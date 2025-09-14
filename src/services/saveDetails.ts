import { models } from "../models/index.ts";

const saveDetails = async (values: any, modelName: string): Promise<any> => {
  try {
    const Model = models[modelName];
    if (!Model) throw new Error(`Model '${modelName}' not found`);
    const newDoc = new Model(values);
    return await newDoc.save();
  } catch (error: any) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      const value = error.keyValue[field];
      throw new Error(
        `Document with this ${field} '${value}' already exists`
      );
    }
    throw new Error(error.message || "Save failed");
  }
};

export default saveDetails;
