
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "James Nangomo",
  location: "Kenya",
  goals: [
    "Become a professional software engineer",
    "Learn full-stack web development",
    "Master JavaScript and TypeScript",
    "Build useful applications",
    "Become a successful technology entrepreneur"
  ],
  githubUrl: "https://github.com/YOUR-GITHUB-USERNAME"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}. I am from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
