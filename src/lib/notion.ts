import { Client } from '@notionhq/client';
import { NotionToMarkdown } from 'notion-to-md';
import { notesData, type NoteItem } from '@/data/notes';

export type { NoteItem };
export const fallbackNotes: NoteItem[] = notesData;

interface NotionProperty {
  title?: Array<{ plain_text?: string }>;
  rich_text?: Array<{ plain_text?: string }>;
  select?: { name?: string };
}

interface NotionPage {
  id: string;
  properties: {
    Title?: NotionProperty;
    Category?: NotionProperty;
    ReadTime?: NotionProperty;
    Snippet?: NotionProperty;
  };
}

interface NotionQueryResponse {
  results: NotionPage[];
}

export async function getNotionNotes(): Promise<NoteItem[]> {
  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;

  if (!token || !databaseId) {
    return fallbackNotes;
  }

  try {
    const notion = new Client({ auth: token });
    const n2m = new NotionToMarkdown({ notionClient: notion });

    const response = (await notion.request({
      path: `databases/${databaseId}/query`,
      method: 'post',
      body: {
        filter: {
          property: 'Published',
          checkbox: {
            equals: true,
          },
        },
        sorts: [
          {
            timestamp: 'created_time',
            direction: 'descending',
          },
        ],
      },
    })) as NotionQueryResponse;

    const notes = await Promise.all(
      response.results.map(async (page): Promise<NoteItem> => {
        const mdblocks = await n2m.pageToMarkdown(page.id);
        const mdString = n2m.toMarkdownString(mdblocks);

        const categoryVal = page.properties.Category?.select?.name?.toLowerCase() || 'dev';
        const validCategory: NoteItem['category'] =
          categoryVal === 'dsa' ||
          categoryVal === 'dev' ||
          categoryVal === 'fullstack' ||
          categoryVal === 'security'
            ? categoryVal
            : 'dev';

        return {
          id: page.id,
          title: page.properties.Title?.title?.[0]?.plain_text || 'Untitled Note',
          category: validCategory,
          readTime: page.properties.ReadTime?.rich_text?.[0]?.plain_text || '3 min read',
          snippet: page.properties.Snippet?.rich_text?.[0]?.plain_text || '',
          content: mdString.parent || 'No content found.',
        };
      })
    );

    return notes.length > 0 ? notes : fallbackNotes;
  } catch (error) {
    console.error('Error fetching Notion notes:', error);
    return fallbackNotes;
  }
}
