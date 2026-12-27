import type { SkillCategory } from '../types';

const devicon = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
const simpleIcons = 'https://cdn.simpleicons.org';

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    label: 'Programming Languages',
    items: [
      { name: 'Python', icon: `${devicon}/python/python-original.svg` },
      { name: 'TypeScript', icon: `${devicon}/typescript/typescript-original.svg` },
      { name: 'SQL', icon: `${devicon}/postgresql/postgresql-original.svg` },
      { name: 'Terraform', icon: `${devicon}/terraform/terraform-original.svg` },
    ],
  },
  {
    label: 'Cloud & DevOps',
    items: [
      { name: 'Azure', icon: `${devicon}/azure/azure-original.svg` },
      { name: 'GCP', icon: `${devicon}/googlecloud/googlecloud-original.svg` },
      { name: 'Docker', icon: `${devicon}/docker/docker-original.svg` },
      { name: 'Kubernetes', icon: `${devicon}/kubernetes/kubernetes-plain.svg` },
      { name: 'GitHub Actions', icon: `${devicon}/github/github-original.svg` },
    ],
  },
  {
    label: 'Data Engineering',
    items: [
      { name: 'PySpark', icon: `${devicon}/apachespark/apachespark-original.svg` },
      { name: 'Airflow', icon: `${devicon}/apacheairflow/apacheairflow-original.svg` },
      { name: 'Kafka', icon: `${devicon}/apachekafka/apachekafka-original.svg` },
      { name: 'Databricks', icon: `${simpleIcons}/databricks/FF3621` },
      { name: 'Delta Lake', icon: `${simpleIcons}/apacheparquet` },
    ],
  },
  {
    label: 'AI Engineering',
    items: [
      { name: 'FastAPI', icon: `${devicon}/fastapi/fastapi-original.svg` },
      { name: 'LangGraph', icon: `${simpleIcons}/langchain/7FC8FF` },
      { name: 'React', icon: `${devicon}/react/react-original.svg` },
      { name: 'Next.js', icon: `${devicon}/nextjs/nextjs-original.svg` },
      { name: 'MCP / A2A / AGUI', icon: `${simpleIcons}/modelcontextprotocol` },
    ],
  },
];
