import { ENTRIES, HELLO_JAVA, HELLO_PY, TOPICS } from './entries';

export interface CheatSheetEntry {
  id: string;
  index: number;
  topic: string;
  title: string;
  python: string;
  java: string;
  gotcha: string;
  docs?: string;
  isHelloWorld?: boolean;
}

export const ALL_TOPICS = TOPICS;

export const HELLO_WORLD_ENTRY: CheatSheetEntry = {
  id: 'hello-world',
  index: 0,
  topic: 'Basics',
  title: 'Hello, World!',
  python: HELLO_PY,
  java: HELLO_JAVA,
  gotcha:
    'Every Java program lives inside a `class` whose name matches the file (`HelloWorld.java`), starts in `public static void main(String[] args)`, and ends statements with `;`.',
  isHelloWorld: true,
};

export const MAPPING_ENTRIES: CheatSheetEntry[] = ENTRIES.map(
  ([id, topic, title, python, java, gotcha, docs], i) => ({
    id,
    index: i + 1,
    topic,
    title,
    python,
    java,
    gotcha,
    docs,
  }),
);

export const ALL_ENTRIES: CheatSheetEntry[] = [HELLO_WORLD_ENTRY, ...MAPPING_ENTRIES];

export const TOPIC_ACCENT: Record<string, string> = {
  Basics: 'cyan',
  'Numbers & Types': 'amber',
  Strings: 'emerald',
  'Control Flow': 'violet',
  Methods: 'sky',
  'Classes & OOP': 'orange',
  Collections: 'pink',
  Errors: 'rose',
  Functional: 'teal',
  'Modules & Tools': 'indigo',
  'FRC / WPILib': 'frc',
};
