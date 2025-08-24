import { useRef, useState } from "react";
import {
  GptMessage,
  MyMessage,
  TypingLoader,
  TextMessageBox,
} from "../../components";
import { ProsConsDiscusserStreamGeneratorUseCase } from "../../../core/use-cases";

interface Message {
  text: string;
  isGPT: boolean;
}
export const ProsConsStreamPage = () => {
  const abortController = useRef(new AbortController());
  const isRunnig = useRef(false);

  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const hanldePost = async (text: string) => {
    if (isRunnig.current) {
      abortController.current.abort();
      abortController.current = new AbortController();
    }

    setIsLoading(true);
    isRunnig.current = true;

    setMessages((prev) => [...prev, { text, isGPT: false }]);
    const stream = ProsConsDiscusserStreamGeneratorUseCase(
      text,
      abortController.current.signal,
    );
    setIsLoading(false);
    setMessages((prev) => [...prev, { text: "", isGPT: true }]);

    for await (const text of stream) {
      setMessages((messages) => {
        const newMessages = [...messages];
        newMessages[newMessages.length - 1].text = text;

        return newMessages;
      });
    }

    isRunnig.current = false;
    // const reader = await ProsConsDiscusserStreamUseCase(text);
    // setIsLoading(false);

    // if (!reader) return alert("No se pudo generar el reader");

    // const decoder = new TextDecoder();
    // let message = "";

    // setMessages((prev) => [...prev, { text: message, isGPT: true }]);

    // while (true) {
    //   const { value, done } = await reader.read();
    //   if (done) break;

    //   const decodedChunk = decoder.decode(value, { stream: true });

    //   message += decodedChunk;

    //   setMessages((prev) => {
    //     const newMessages = [...prev];
    //     newMessages[newMessages.length - 1].text = message;

    //     return newMessages;
    //   });
    // }
  };
  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="¿Que deseas compara hoy?" />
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

