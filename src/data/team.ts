// Edit roles and bios here. Photos go in public/team/<id>.jpg (square, about 800 px).
export type Member = {
  id: string;
  name: string;
  role: string;
  nickname?: string;
  focus: string;
  bio: string;
  photo?: string;
  linkedin?: string;
};

export const team: Member[] = [
  {
    id: 'alex',
    name: 'Alex Robins',
    role: 'CEO',
    nickname: 'The Gaffer',
    focus: 'Presents: corporate profile, video and team; client brief and building context; programme, compliance and recommendation',
    bio: 'Short professional bio (40 to 60 words).',
    photo: '/team/alex.jpg',
  },
  {
    id: 'hassan',
    name: 'Hassan Sharif',
    role: 'Chief Building Surveyor',
    nickname: 'The Damp Whisperer',
    focus: 'Presents: inspection and pathology evidence; schedule of works',
    bio: 'Short professional bio (40 to 60 words).',
    photo: '/team/hassan.jpg',
  },
  {
    id: 'matthew',
    name: 'Matthew Wheeler',
    role: 'Principal Conservation & Sustainability Consultant',
    nickname: 'The Renewal Doctor',
    focus: 'Presents: rehabilitation strategy and specification; sustainability and carbon reduction',
    bio: 'Short professional bio (40 to 60 words).',
    photo: '/team/matthew.jpg',
  },
  {
    id: 'grant',
    name: 'Grant Sidwell',
    role: 'Head of Design & Visualisation',
    nickname: 'The Colouring-In Department',
    focus: 'Presents: design proposal, existing and proposed; 3D model and visuals',
    bio: 'Short professional bio (40 to 60 words): background, interests in building surveying, and what you bring to Aspira.',
    photo: '/team/grant.jpg',
  },
];

export const byId = (id?: string) => team.find((m) => m.id === id);
