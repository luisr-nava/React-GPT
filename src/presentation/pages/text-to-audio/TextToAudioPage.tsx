import { useState } from "react";
import {
  GptMessage,
  MyMessage,
  TypingLoader,
  TextMessageBoxSelect,
  GptMessageAudio,
} from "../../components";
import { textToAudioUseCase } from "../../../core/use-cases";

const displaimer = `## ¿Que audio quieres generar hoy?
* Todo el audio generado es por Ia`;

const voices = [
  { id: "nova", text: "Nova" },
  { id: "alloy", text: "Alloy" },
  { id: "echo", text: "Echo" },
  { id: "fable", text: "Fable" },
  { id: "onyx", text: "Onyx" },
  { id: "shimmer", text: "Shimmer" },
];

interface TextMessage {
  text: string;
  isGPT: boolean;
  type: "text";
}

interface AudioMessage {
  text: string;
  isGPT: boolean;
  audio: string;
  type: "audio";
}

type Message = TextMessage | AudioMessage;
export const TextToAudioPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const hanldePost = async (text: string, selectedVoice: string) => {
    setIsLoading(true);
    setMessages((prev) => [...prev, { text, isGPT: false, type: "text" }]);
    const { ok, message, audioUrl } = await textToAudioUseCase(
      text,
      selectedVoice,
    );
    setIsLoading(false);
    if (!ok) return;

    setMessages((prev) => [
      ...prev,
      {
        text: `${selectedVoice} - ${message}`,
        isGPT: true,
        type: "audio",
        audio: audioUrl!,
      },
    ]);
  };
  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text={displaimer} />
          {messages.map((message, index) =>
            message.isGPT ? (
              message.type === "audio" ? (
                <GptMessageAudio
                  key={index}
                  text={message.text}
                  audio={message.audio}
                />
              ) : (
                <GptMessage key={index} text={message.text} />
              )
            ) : message.type === "audio" ? (
              <GptMessageAudio
                key={index}
                text={message.text}
                audio={message.audio}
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

      <TextMessageBoxSelect
        onSendMessage={hanldePost}
        placeholder="Escribe tu texto aquí."
        options={voices}
      />
    </div>
  );
};

