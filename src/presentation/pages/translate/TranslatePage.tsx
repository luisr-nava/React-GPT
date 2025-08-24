import { useState } from "react";
import {
  GptMessage,
  MyMessage,
  TypingLoader,
  TextMessageBoxSelect,
} from "../../components";
import { translateUseCase } from "../../../core/use-cases";

interface Message {
  text: string;
  isGPT: boolean;
}
const languages = [
  { id: "alemán", text: "Alemán" },
  { id: "árabe", text: "Árabe" },
  { id: "bengalí", text: "Bengalí" },
  { id: "francés", text: "Francés" },
  { id: "hindi", text: "Hindi" },
  { id: "inglés", text: "Inglés" },
  { id: "japonés", text: "Japonés" },
  { id: "mandarín", text: "Mandarín" },
  { id: "portugués", text: "Portugués" },
  { id: "ruso", text: "Ruso" },
];

export const TranslatePage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const hanldePost = async (text: string, selectedOption: string) => {
    setIsLoading(true);
    const newMessage = `Traduce: ${text} al idioma ${selectedOption}`;
    setMessages((prev) => [...prev, { text: newMessage, isGPT: false }]);

    const { ok, message } = await translateUseCase(text, selectedOption);
    setIsLoading(false);

    if (!ok) return alert(`Error al traducir: ${message}`);

    setMessages((prev) => [...prev, { text: message, isGPT: true }]);
  };
  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="¿Que quieres traducir hoy?" />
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

      <TextMessageBoxSelect
        onSendMessage={hanldePost}
        placeholder="Escribe tu texto aquí."
        options={languages}
      />
    </div>
  );
};

