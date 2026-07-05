import { NextRequest } from "next/server";
import { generateText, Output } from "ai";
import { groq } from "@ai-sdk/groq";
import { z } from "zod";
import { ROSTER } from "@/components/pixel/roster";
import { PROP_IDS, resolvePropId } from "@/components/pixel/props";

// Groq's flagship open model — fast, free-tier friendly, and one of the two
// Groq models with native structured-output support (needed for Output.object).
// Override with GROQ_MODEL if you prefer another (e.g. openai/gpt-oss-20b).
const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

// The LLM call can take a little while — give it room.
export const maxDuration = 60;

/**
 * The shape we ask the model to fill in. Kept deliberately small so the model
 * spends its effort on good dialogue rather than bookkeeping: it picks who
 * appears in each little walking scene and gives each of them one punchy line.
 */
const ParadeSchema = z.object({
  title: z.string().describe("A short, evocative title for this custom parade"),
  intro: z
    .string()
    .describe("One playful sentence that sets up the parade for the viewer"),
  scenes: z
    .array(
      z.object({
        caption: z
          .string()
          .describe("A very short caption naming what happens in this scene"),
        actors: z
          .array(
            z.object({
              charId: z
                .string()
                .describe(
                  "The character id from the allowed roster (preferred), or their full name if not in the roster"
                ),
              name: z.string().describe("The character's display name"),
              line: z
                .string()
                .describe(
                  "One short, punchy, in-character line of dialogue (max ~10 words)"
                ),
              heart: z
                .boolean()
                .describe("true if this character is lovestruck / swooning here"),
              prop: z
                .string()
                .nullable()
                .describe(
                  `A pixel prop this character carries, chosen from the allowed props: ${PROP_IDS.join(
                    ", "
                  )}. Use it when the action calls for it (e.g. "ramen" when eating, "note" when dancing, "book" for Kakashi). Use null if none fits.`
                ),
            })
          )
          .min(1)
          .max(4),
      })
    )
    .min(1)
    .max(6),
});

type Actor = z.infer<typeof ParadeSchema>["scenes"][number]["actors"][number];

/** Attach the sprite/colour metadata the renderer needs for each actor. */
function enrich(actor: Actor) {
  const idL = String(actor.charId ?? "").toLowerCase();
  const nameL = String(actor.name ?? "").toLowerCase();
  const meta = ROSTER.find(
    (c) =>
      c.id.toLowerCase() === idL ||
      c.name.toLowerCase() === nameL ||
      c.short?.toLowerCase() === nameL
  );
  const prop = resolvePropId(actor.prop);
  return {
    charId: meta?.id ?? actor.charId ?? actor.name,
    name: meta?.name ?? actor.name,
    line: actor.line,
    heart: actor.heart,
    ...(prop ? { prop } : {}),
    team: meta?.team ?? "Shinobi",
    village: meta?.village ?? "",
    accent: meta?.accent ?? "#c2a35a",
    anim: meta?.anim ?? "calm",
  };
}

export async function POST(request: NextRequest) {
  let body: { scenario?: string; cast?: string[]; mood?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const scenario = (body.scenario ?? "").trim();
  if (!scenario) {
    return Response.json(
      { error: "Tell me what you'd like your parade to be about." },
      { status: 400 }
    );
  }

  if (!process.env.GROQ_API_KEY) {
    return Response.json(
      {
        error:
          "The parade summoner isn't configured yet — add a free GROQ_API_KEY to .env.local.",
      },
      { status: 503 }
    );
  }

  const cast = (body.cast ?? []).filter(Boolean);
  const mood = (body.mood ?? "").trim();

  // A compact catalogue of who the model may cast, so it uses real sprites.
  const roster = ROSTER.map((c) => `${c.id} — ${c.name} (${c.village})`).join("\n");

  const castLine = cast.length
    ? `The viewer specifically wants these characters to star: ${cast.join(", ")}. Build the parade around them and give them the most moments. You may add a few supporting characters if it makes the scene funnier or sweeter, but keep the requested characters central.`
    : `The viewer didn't pick a specific cast, so surprise them with a fitting ensemble drawn from the roster.`;

  const moodLine = mood
    ? `Overall mood: ${mood}. Let every line lean into that tone.`
    : "";

  try {
    const { output } = await generateText({
      model: groq(MODEL),
      // gpt-oss are reasoning models; keep the thinking light so it stays snappy
      providerOptions: { groq: { reasoningEffort: "low" } },
      output: Output.object({ schema: ParadeSchema }),
      system: [
        "You are the scene director for a pixel-art Naruto street parade.",
        "The parade is a sequence of little groups that walk across the screen one after another. Each group is a 'scene'. For every scene, cast 1-4 characters and give each of them ONE short line of dialogue that they speak as they pass by.",
        "Rules:",
        "- Keep every line short, punchy, and unmistakably in character (Naruto says 'dattebayo', Kakashi is dryly late, Rock Lee shouts about youth, etc.).",
        "- Aim for 2-4 scenes unless the viewer clearly wants more.",
        "- Prefer characters from the allowed roster and return their exact id as charId. Only invent a name if the viewer insists on someone not listed.",
        "- Set heart:true for a character who is visibly swooning/lovestruck in that scene.",
        `- Give a character a 'prop' from this list whenever the action calls for one so the scene reads visually: ${PROP_IDS.join(
          ", "
        )}. For example, hand out 'ramen' bowls in an eating scene and 'note's in a dancing scene. Only use ids from this list; omit prop otherwise.`,
        "- Make it feel like a cohesive story or running gag, not random cameos.",
        "",
        "Allowed roster (id — Name (village)):",
        roster,
      ].join("\n"),
      prompt: [
        `Scenario from the viewer: "${scenario}"`,
        castLine,
        moodLine,
      ]
        .filter(Boolean)
        .join("\n\n"),
    });

    const scenes = output.scenes.map((scene, i) => ({
      id: `scene-${i}`,
      caption: scene.caption,
      actors: scene.actors.map(enrich),
    }));

    return Response.json({ title: output.title, intro: output.intro, scenes });
  } catch (err) {
    console.error("[parade] generation failed", err);
    return Response.json(
      { error: "The summoning fizzled. Try again in a moment." },
      { status: 502 }
    );
  }
}
