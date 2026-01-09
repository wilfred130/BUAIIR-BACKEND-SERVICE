import { User } from '../user/entities/user.entity';
import { Paper } from '../papers/entities/paper.entity';
import { News } from '../news/entities/news.entity';
import { ResearchArea } from '../research-areas/entities/research-area.entity';
import { TeamMember } from '../team/entities/team.entity';
import { Blog } from 'src/blog/entities/blog.entity';
import { BlogSection } from 'src/blog-section/entities/blog-section.entity';
import { NewsSection } from 'src/news-sections/entities/news-section.entity';
import { Advisor } from 'src/advisors/entities/advisor.entity';
import { TeamInsight } from 'src/team-insights/entities/team-insight.entity';
import { Project } from 'src/projects/entities/project.entity';

export const ENTITIES = [
  User,
  Paper,
  News,
  ResearchArea,
  Blog,
  BlogSection,
  NewsSection,
  News,
  TeamMember,
  Advisor,
  TeamInsight,
  Project,
];
