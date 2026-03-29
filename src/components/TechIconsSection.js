import React from 'react';
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiRedux,
  SiNextdotjs, SiTailwindcss, SiBootstrap, SiElectron,
  SiGithub, SiJira, SiLinux, SiFigma,
} from 'react-icons/si';

const techs = [
  { Icon: SiHtml5,       name: 'HTML5',        color: '#e34f26' },
  { Icon: SiCss,         name: 'CSS3',         color: '#1572b6' },
  { Icon: SiJavascript,  name: 'JavaScript',   color: '#f7df1e' },
  { Icon: SiReact,       name: 'React.js',     color: '#61dafb' },
  { Icon: SiRedux,       name: 'Redux',        color: '#764abc' },
  { Icon: SiNextdotjs,   name: 'Next.js',      color: '#ffffff' },
  { Icon: SiTailwindcss, name: 'Tailwind CSS', color: '#38bdf8' },
  { Icon: SiBootstrap,   name: 'Bootstrap',    color: '#7952b3' },
  { Icon: SiElectron,    name: 'Electron.js',  color: '#47848f' },
  { Icon: SiGithub,      name: 'GitHub',       color: '#ffffff' },
  { Icon: SiJira,        name: 'Jira',         color: '#0052cc' },
  { Icon: SiLinux,       name: 'Linux',        color: '#fcc624' },
  { Icon: SiFigma,       name: 'Figma',        color: '#f24e1e' },
];

function TechIconsSection() {
  return (
    <section id="tech" className="section techIconsSection">
      <div className="sectionHeader">
        <h2>Technologies</h2>
        <p className="sectionSub">Tools &amp; technologies I work with every day.</p>
      </div>

      <div className="techIconsGrid">
        {techs.map(({ Icon, name, color }) => (
          <div key={name} className="techIconCard" title={name} style={{ '--tech-color': color }}>
            <div className="techIconWrap">
              <Icon className="techSvgIcon" />
            </div>
            <span className="techIconName">{name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechIconsSection;
