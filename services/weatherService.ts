import { GoogleGenAI } from "@google/genai";
import { WeatherData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// 解析AI返回的JSON字符串，处理Markdown代码块
const parseJSON = (text: string): any => {
  try {
    // 移除可能存在的 Markdown 代码块标记
    const jsonString = text.replace(/```json|```/g, '').trim();
    return JSON.parse(jsonString);
  } catch (e) {
    console.error("Failed to parse JSON from AI response:", text);
    throw new Error("数据解析失败，请重试");
  }
};

export const fetchWeather = async (location: string): Promise<WeatherData> => {
  const prompt = `
    请搜索 "${location}" 的实时天气以及未来3天的天气预报。
    
    你需要返回一个严格的 JSON 格式数据（不要包含任何Markdown标记以外的文本），结构如下：
    {
      "cityName": "城市名称",
      "currentTemp": 数字 (摄氏度),
      "humidity": 数字 (百分比，不带%),
      "windSpeed": "风速字符串 (例如: 3级 或 15km/h)",
      "condition": "简短天气状况 (例如: 晴朗, 多云)",
      "description": "一句简短的天气描述建议 (例如: 适合户外运动，请注意防晒)",
      "forecast": [
        {
          "date": "MM-DD",
          "tempHigh": 数字,
          "tempLow": 数字,
          "condition": "简短天气状况",
          "chanceOfRain": "降雨概率 (可选)"
        },
        ... (共3天)
      ]
    }
    确保数据是基于最新的搜索结果。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // 注意：使用 googleSearch 时不能设置 responseMimeType 为 JSON，
        // 必须依靠 prompt 指令让模型输出 JSON 字符串。
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("未获取到数据");
    }

    const parsedData = parseJSON(text);

    // 提取搜索来源链接
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk) => chunk.web)
      .filter((web) => web !== undefined && web !== null)
      .map((web) => ({ uri: web.uri, title: web.title }));

    return {
      ...parsedData,
      sources: sources || [],
    };
  } catch (error) {
    console.error("Weather fetch error:", error);
    throw error;
  }
};