import { useState } from "react";
import {
  GptMessage,
  MyMessage,
  TypingLoader,
  TextMessageBox,
} from "../../components";
import { ProsConsDiscusserUseCase } from "../../../core/use-cases";

interface Message {
  text: string;
  isGPT: boolean;
}
export const ProsConsPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const hanldePost = async (text: string) => {
    setIsLoading(true);
    setMessages((prev) => [...prev, { text, isGPT: false }]);
    const { ok, content } = await ProsConsDiscusserUseCase(text);

    setIsLoading(false);
    if (!ok) return;

    setMessages((prev) => [...prev, { text: content, isGPT: true }]);
  };
  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Hola, puedes escribir lo que sea que quieres que compare y te dare mis puntos de vista. " />
          {messages.map((message, index) =>
            message.isGPT ? (
              <GptMessage key={index} text={message.text} />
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

