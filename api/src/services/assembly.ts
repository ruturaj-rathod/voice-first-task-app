import axios from "axios";
import fs from "fs-extra";
import { env } from "../config/env.js";

const baseUrl = "https://api.assemblyai.com";

const headers = {
  authorization: env.ASSEMBLY_AI_API_KEY,
};

export const transcribeAudio = async (filePath: string): Promise<string> => {
  try {
    const audioData = await fs.readFile(filePath);
    const uploadResponse = await axios.post(`${baseUrl}/v2/upload`, audioData, {
      headers,
    });

    const audioUrl = uploadResponse.data.upload_url;

    const data = {
      audio_url: audioUrl,
      language_detection: true,
      speech_models: ["universal-3-pro", "universal-2"],
    };

    const url = `${baseUrl}/v2/transcript`;
    const response = await axios.post(url, data, { headers });

    const transcriptId = response.data.id;
    const pollingEndpoint = `${baseUrl}/v2/transcript/${transcriptId}`;

    while (true) {
      const pollingResponse = await axios.get(pollingEndpoint, {
        headers,
      });
      const transcriptionResult = pollingResponse.data;

      if (transcriptionResult.status === "completed") {
        await fs.remove(filePath); // remove the temp file
        return transcriptionResult.text;
      } else if (transcriptionResult.status === "error") {
        await fs.remove(filePath);
        throw new Error(`Transcription failed: ${transcriptionResult.error}`);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
    }
  } catch (error) {
    // ensure file is cleaned up if error occurs before cleanup
    if (await fs.pathExists(filePath)) {
      await fs.remove(filePath);
    }
    throw error;
  }
};
