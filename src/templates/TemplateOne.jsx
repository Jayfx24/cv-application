import { ListItem, ItemList } from "../components/ListItems";

export default function TemplateOne({ data }) {
  const profile = data.personalInfo;
  const skills = data.skills;
  const languages = data.language;
  const workEx = data.work;
  const education = data.education;

  return (
    <section className="template-one">
      <div className="template-heading">
        <h1 className="heading-name">
          {profile.firstName + " " + profile.lastName}
        </h1>
        <h2 className="heading-job-title">{profile.jobTitle}</h2>
      </div>

      <div className="template-left">
        <div className="template-contact">
          <h3>CONTACT</h3>
          <ul className="contact-list">
            <li className="contact-item">
              <span className="icon"> {profile.telephone}</span>
            </li>
            <li className="contact-item">
              <span className="icon"> {profile.email}</span>
            </li>
            <li className="contact-item">
              <span className="icon"> {profile.address}</span>
            </li>
          </ul>
        </div>
        <div className="template-skills">
          <h3>SKILLS</h3>
          <ul className="skills-list">
            {skills.map((skill) => {
              const tools = skill.tools ? skill.tools.split(",") : [];

              return (
                <li key={skill.id}>
                  <strong>{skill.name} </strong>
                  {tools.length > 0 && (
                    <ul className="tool-list">
                      {tools.map((tool, i) => (
                        <li key={i} className="tool-item">
                          {tool.trim()}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="template-language">
          <h3>Languages</h3>
          <ul className="language-list">
            {languages &&
              languages.map(({ language, proficiency }) => (
                <li className="language">{language + " "(proficiency)}</li>
              ))}
          </ul>
        </div>
      </div>

      <div className="template-right">
        {profile.summary && (
          <div className="profile-summary">
            <h3>PROFILE</h3>
            <p>{profile.summary}</p>
          </div>
        )}
        {workEx && (
          <div className="template-work">
            <h3>WORK EXPERIENCE</h3>
            <ul className="work-list">
              {workEx.map((work) => {
                const roles = work.roles;
                return (
                  <li className="work-item" key={work.id}>
                    <div className="work-heading">
                      <div className="work-title">
                        <h4>{work.company}</h4>
                        <h5>{work.position}</h5>
                      </div>
                      <p className="work-period">
                        {work.startDate + "-" + work.endDate}
                      </p>
                    </div>
                    <ul className="role-list">
                      {roles.map((role, i) => (
                        <li className="role-item" key={i}>
                          {role}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="template-education">
          <h3>EDUCATION</h3>
          <ul className="education-list">
            {education.map((edu) => {
              return (
                <li>
                  {" "}
                  <div className="education-heading">
                    <div className="education-title">
                      <h4>{work.degree}</h4>
                      <h5>{work.school}</h5>
                    </div>
                    <p className="education-period">
                      {education.startDate + "-" + education.endDate}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
