export const ProsConsDiscusserStreamUseCase = async (prompt: string) => {
  try {
    const resp = await fetch(
      `${import.meta.env.VITE_GPT_API}/pros-cons-discusser-stream`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      },
    );

    if (!resp.ok) {
      throw new Error("No se pudo completar la solicitud. Intente nuevamente.");
    }
    const reader = resp.body?.getReader();

    if (!reader) {
      console.log("No se pudo leer la respuesta. Intente nuevamente.");

      return null;
    }

    return reader;
    
    // const decoder = new TextDecoder();
    // let text = "";
    // while (true) {
    //   const { done, value } = await reader.read();
    //   if (done) {
    //     break;
    //   }
    //   const decodedChunk = decoder.decode(value, { stream: true });
    //   text += decodedChunk;
    // }
  } catch (error) {
    return null;
  }
};

