import OpenAI from "openai";

let client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!client) {
    client = new OpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY!,
      baseURL: "https://api.deepseek.com/v1",
    });
  }
  return client;
}

export async function chat(messages: { role: string; content: string }[]): Promise<string> {
  const response = await getClient().chat.completions.create({
    model: "deepseek-chat",
    messages: messages as any,
    temperature: 0.7,
    max_tokens: 2048,
  });
  return response.choices[0]?.message?.content || "";
}

export async function generateExercises(
  chapterTitle: string,
  subjectName: string,
  grade: string,
  count: number = 5
): Promise<string> {
  const prompt = "You are a " + grade + " " + subjectName + " teacher. " +
    "Create " + count + " homework questions for chapter: " + chapterTitle + ".\n" +
    "Requirements:\n" +
    "1. Types: choice, fill_blank, short_answer, calculation (for math/physics), recitation (for language)\n" +
    "2. DO NOT include essay/composition type questions\n" +
    "3. Each question has type, question, and score\n" +
    "4. Provide reference answers\n" +
    "5. Difficulty appropriate for " + grade + " students\n" +
    "Output JSON: [{\"type\":\"choice\",\"question\":\"...\",\"options\":[\"A. ...\",\"B. ...\"],\"answer\":\"A\",\"score\":5}, ...]";

  return await chat([{ role: "user", content: prompt }]);
}

export async function gradeHomework(
  subjectName: string,
  grade: string,
  chapterTitle: string,
  exercises: string,
  studentAnswers: string
): Promise<string> {
  const prompt = "You are a " + grade + " " + subjectName + " grading teacher.\n" +
    "Chapter: " + chapterTitle + "\n" +
    "Exercises:\n" + exercises + "\n" +
    "Student Answers:\n" + studentAnswers + "\n\n" +
    "Grade each question, provide: correct/incorrect, score, solution approach for wrong answers, total score, overall comment.";

  return await chat([{ role: "user", content: prompt }]);
}

export async function answerQuestion(
  subjectName: string,
  grade: string,
  question: string
): Promise<string> {
  const prompt = "You are a Guangzhou " + grade + " " + subjectName + " tutor. " +
    "Student asks: " + question + "\n" +
    "Explain in simple terms with examples.";

  return await chat([{ role: "user", content: prompt }]);
}
