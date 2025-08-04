'use server';
import { GoogleGenAI } from '@google/genai';
import db from '@/utils/db';
import Query from '@/models/query';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export async function runAi(text: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash-001',
    contents: text,
  });
  //console.log(response.text);
  return response.text;
}

export async function saveQuery(
  template: Object,
  email: string,
  query: string,
  content: string
) {
  try {
    await db();
    const newQuery = new Query({
      template,
      email,
      query,
      content,
    });
    await newQuery.save();
    return {
      ok: true,
    };
  } catch (err) {
    console.log(err);
    return {
      ok: false,
    };
  }
}

export async function getQueries(
  email: string,
  page: number,
  pageSize: number
) {
  try {
    await db();
    const skip = (page - 1) * pageSize;
    const totalQueries = await Query.countDocuments({ email });
    const queries = await Query.find({ email })
      .skip(skip)
      .limit(pageSize)
      .sort({ createdAt: -1 });

    return {
      queries,
      totalPages: Math.ceil(totalQueries / pageSize),
    };
  } catch (err) {
    return {
      ok: false,
    };
  }
}

export async function usageCount(email: string) {
  try {
    await db();
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;

    const result = await Query.aggregate([
      {
        $match: {
          email: email,
          $expr: {
            $and: [
              { $eq: [{ $year: '$createdAt' }, currentYear] },
              { $eq: [{ $month: '$createdAt' }, currentMonth] },
            ],
          },
        },
      },
      {
        $project: {
          wordCount: {
            $size: {
              $split: [{ $trim: { input: '$content' } }, ' '],
            },
          },
        },
      },
      {
        $group: {
          _id: null,
          totalWords: { $sum: '$wordCount' },
        },
      },
    ]);
    return result.length > 0 ? result[0].totalWords : 0;
  } catch (err) {
    throw new Error('Error accessing word count.');
  }
}
