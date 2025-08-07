import { AnswerQuestionUseCase } from "./answer-question";
import { AnswersRepository } from "../repositories/answers-repository";
import { Answer } from "../../enterprise/entities/answer";

const fakeAnswerRepository: AnswersRepository = {
  create: async (answer: Answer) => {},
};

test("create an answer", async () => {
  const answerQuetion = new AnswerQuestionUseCase(fakeAnswerRepository);

  const answer = await answerQuetion.execute({
    questionId: "1",
    instructorId: "1",
    content: "Nova resposta",
  });

  expect(answer.content).toEqual("Nova resposta");
});
