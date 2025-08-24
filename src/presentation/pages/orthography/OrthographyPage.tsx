import { useState } from "react";
import {
  GptMessage,
  GptOrthographyMessage,
  MyMessage,
  TextMessageBox,
  TypingLoader,
} from "../../components";
import { orthographyUseCase } from "../../../core/use-cases";

interface Message {
  text: string;
  isGPT: boolean;
  info?: {
    userScore: number;
    errors: string[];
    message: string;
  };
}
export const OrthographyPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const hanldePost = async (text: string) => {
    setIsLoading(true);

    setMessages((prev) => [...prev, { text, isGPT: false }]);
    const data = await orthographyUseCase(text);
    if (!data.ok) {
      setMessages((prev) => [
        ...prev,
        { text: "No se pudo procesar el texto", isGPT: true },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          text: data.message,
          isGPT: true,
          info: {
            errors: data.errors,
            message: data.message,
            userScore: data.userScore,
          },
        },
      ]);
    }

    setIsLoading(false);
  };
  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Hola, puedes escribir tu texto en español, y te puedo ayudar con las correcciones" />
          {messages.map((message, index) =>
            message.isGPT ? (
              <GptOrthographyMessage
                key={index}
                errors={message.info!.errors}
                message={message.info!.message}
                userScore={message.info!.userScore}
              />
            ) : (
              <MyMessage key={index} text={message.text} />
            ),
          )}
          {isLoading && (
            <div className="col-start-1 col-end-12 ">
              <TypingLoader className="fade-in" />
            </div>
          )}
        </div>
      </div>

      <TextMessageBox
        onSendMessage={hanldePost}
        placeholder="Escribe tu texto aquí."
        disableCorrections
      />
    </div>
  );
};

