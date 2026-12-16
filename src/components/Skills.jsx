import { FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJava, FaPython, FaReact } from 'react-icons/fa';
import {
  SiC, SiDjango, SiJavascript, SiMysql, SiPostgresql, SiPostman, SiSpringboot, SiTailwindcss, SiXampp,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { Code2, Server } from 'lucide-react';
import { skillCategories } from '../data/skills';
import '../styles/Skills.css';

const SKILL_ICON_MAP = {
  java: FaJava, python: FaPython, javascript: SiJavascript, c: SiC, html: FaHtml5, css: FaCss3Alt,
  react: FaReact, tailwind: SiTailwindcss, springboot: SiSpringboot, django: SiDjango, api: Server,
  mysql: SiMysql, postgresql: SiPostgresql, git: FaGitAlt, github: FaGithub, vscode: VscVscode,
  postman: SiPostman, xampp: SiXampp,
};

export default function Skills() {
  return (
    <section id="expertise" className="section">
      <div className="container">
        <div className="section-head">
          <span className="label label--accent">02 / Expertise</span>
          <h2 className="section-title reveal">
            Tools, technologies <em>&amp; ideas.</em>
          </h2>
        </div>

        <ul className="expertise">
          {skillCategories.map((category, i) => (
            <li key={category.id} className="expertise__row reveal">
              <div className="expertise__meta">
                <span className="label">{String(i + 1).padStart(2, '0')}</span>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
              <ul className="expertise__items">
                {category.items.map((skill) => {
                  const Icon = SKILL_ICON_MAP[skill.icon] || Code2;
                  return (
                    <li key={`${category.id}-${skill.name}`}>
                      <Icon aria-hidden="true" />
                      <span>{skill.name}</span>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}