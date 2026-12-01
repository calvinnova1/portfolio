import { skills } from "@/data/site";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-label">
      <div className="container grid-12">
        <p className="label col-label" id="skills-label">
          Tools
        </p>
        <div className="col-content skills-list">
          {skills.map((group) => (
            <div className="skill-row" key={group.category}>
              <h3>{group.category}</h3>
              <ul className="skill-pills" aria-label={group.category}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
