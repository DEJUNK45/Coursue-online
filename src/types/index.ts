export type Course = {
  id: number;
  title: string;
  tag: string;
  duration: number;
  mentor: string;
  progress: number;
  watched: boolean;
  cover: string;
};

export type Mentor = {
  id: number;
  name: string;
  role: string;
};
