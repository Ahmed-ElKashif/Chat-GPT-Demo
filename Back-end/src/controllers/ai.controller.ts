import { Request, Response } from "express";
import { generateRequestSchema } from "../validations/ai.schema.js";
import { processPromptService } from "../services/ai.service.js";

export const handleGenerate = async (req: Request, res: Response) => {
  try {
    // 1. Validate payload
    const validatedData = generateRequestSchema.parse(req.body);

    // 2. Pass to service
    const result = await processPromptService(validatedData);

    // 3. Return response
    res.status(200).json(result);
  } catch (error: any) {
    if (error.name === "ZodError") {
      return res
        .status(400)
        .json({ error: "Invalid payload format", details: error.errors });
    }
    console.error("AI Generation Error:", error.message);
    res.status(500).json({ error: "Failed to process AI request." });
  }
};
