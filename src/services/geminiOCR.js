import { GoogleGenerativeAI } from "@google/generative-ai";

export const GEMINI_MODEL_NAME = "gemini-3-pro-preview";

/**
 * Converts a File object to a GoogleGenerativeAI.Part object.
 * @param {File} file 
 * @returns {Promise<Object>}
 */
async function fileToGenerativePart(file) {
    const base64EncodedDataPromise = new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(file);
    });

    return {
        inlineData: {
            data: await base64EncodedDataPromise,
            mimeType: file.type,
        },
    };
}

/**
 * Analyzes a Bill of Lading document using Gemini.
 * @param {File} file - The document file (image or PDF).
 * @param {string} apiKey - The Gemini API Key.
 * @returns {Promise<Object>} - The structured data and summary.
 */
export async function analyzeBillOfLading(file, apiKey) {
    if (!apiKey) {
        throw new Error("Gemini API Key is missing. Please enter it in the input field.");
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL_NAME });

    const prompt = `
    You are an expert in logistics and document processing. 
    Analyze this Bill of Lading document and extract data into the following JSON format.
    
    Strictly follow this JSON structure. If a field is not found, use an empty string "" or "0" for numbers as appropriate, or "No data extracted".
    
    Target JSON Structure:
    {
      "Dtype": "MBL",
      "items": {
        "0": {
          "GW": "Gross Weight",
          "CBM": "Volume in CBM",
          "size": "Container Size (e.g., 45G0)",
          "status": "0",
          "Quantity": "Quantity",
          "mbl_Seal": "Seal Number",
          "mbl_Container": "Container Number",
          "size_mapping_data": "{\"original\":\"...\",\"code\":\"...\",\"manual\":false,\"mapped_at\":\"...\"}"
        }
      },
      "marks": "Marks and Numbers",
      "action": "approve_waybill",
      "hbl_no": "House Bill of Lading Number",
      "mbl_no": "Master Bill of Lading Number",
      "GW_total": "Total Gross Weight",
      "pkg_type": "Package Type (e.g., PKGS)",
      "CBM_total": "Total Volume",
      "bill_type": "Express",
      "job_class": "FCL",
      "load_port": "Port of Loading Code (e.g., CNNBO)",
      "submaster": "",
      "voyage_no": "Voyage Number",
      "controller": "waybills",
      "waybill_id": "481",
      "Description": "Description of Goods",
      "shipper_tel": "Shipper Telephone",
      "shipping_co": "Shipping Company Code",
      "vessel_code": "Vessel Name",
      "Shipper_name": "Shipper Name",
      "consignee_tel": "Consignee Telephone",
      "on_board_date": "On Board Date",
      "shipper_email": "Shipper Email",
      "Consignee_name": "Consignee Name",
      "Quantity_total": "Total Quantity",
      "discharge_port": "Port of Discharge Code (e.g., AUMEL)",
      "Shipper_address": "Shipper Address",
      "consignee_email": "Consignee Email",
      "DG_refrigeration": "None",
      "destination_port": "Destination Port Code",
      "consignee_address": "Consignee Address",
      "authenticity_token": "Generate a placeholder token",
      "pkg_type_mapping_data": "JSON string for mapping",
      "load_port_mapping_data": "JSON string for mapping",
      "shipping_co_mapping_data": "JSON string for mapping",
      "discharge_port_mapping_data": "JSON string for mapping",
      "destination_port_mapping_data": "JSON string for mapping"
    }

    Return ONLY the raw JSON object. Do not include markdown formatting.
  `;

    try {
        const imagePart = await fileToGenerativePart(file);
        const result = await model.generateContent([prompt, imagePart]);
        const response = await result.response;
        const text = response.text();

        // Clean up potential markdown formatting if the model adds it despite instructions
        const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(cleanedText);
    } catch (error) {
        console.error("Error analyzing document:", error);
        throw error;
    }
}

/**
 * Sends a generic query about the document to Gemini.
 * @param {File} file - The document file.
 * @param {string} query - The user's question.
 * @param {string} apiKey - The Gemini API Key.
 * @returns {Promise<string>} - The answer.
 */
export async function askDocumentQuestion(file, query, apiKey) {
    if (!apiKey) {
        throw new Error("Gemini API Key is missing.");
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL_NAME });

    try {
        const imagePart = await fileToGenerativePart(file);
        const result = await model.generateContent([query, imagePart]);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error asking question:", error);
        throw error;
    }
}
