import { ListItem, ItemList } from "../components/ListItems";

export default function TemplateOne({ data, icons }) {
  const { profile, skills, language, work, education } = data;
  const canShow = Object.entries(profile).some((val) => val !== "") 
  return (
    <section className="template template--one">
      {canShow && (
        <div className="template--one-heading">
          <h1 className="name">{profile.firstName + " " + profile.lastName}</h1>
          <h2 className="job-title">{profile.jobTitle}</h2>
        </div>
      )}

      <div className="template-left">
        {canShow && (
          <div className="template--one-contact">
            <h3>CONTACT</h3>
            <ItemList className="contact-list">
              {Object.keys(profile).map((item, index) => {
                const Icon = icons[item];
                return (
                  ["telephone", "email", "address"].includes(item) && (
                    <ListItem key={index} className="contact-item row">
                      <Icon className="template-icon" />
                      {profile[item]}
                    </ListItem>
                  )
                );
              })}
            </ItemList>
          </div>
        )}
        {skills.length > 0 && (
          <div className="template--one-skills">
            <h3>SKILLS</h3>
            <ItemList className="skills-list main-list">
              {skills.map((skill) => {
                const tools = skill.tools ? skill.tools.split(",") : [];

                return (
                  <ListItem key={skill.id}>
                    <strong>{skill.name} </strong>
                    {tools.length > 0 && (
                      <ItemList className="tool-list sub-list">
                        {tools.map((tool, i) => (
                          <ListItem key={i} className="tool-item">
                            {tool.trim()}
                          </ListItem>
                        ))}
                      </ItemList>
                    )}
                  </ListItem>
                );
              })}
            </ItemList>
          </div>
        )}

        {language.length > 0 && (
          <div className="template--one-language">
            <h3>Languages</h3>
            <ul className="language-list">
              {language &&
                language.map(({ language, proficiency }, index) => (
                  <li key={index} className="language">
                    {language + " (" + proficiency + ")"}
                  </li>
                ))}
            </ul>
          </div>
        )}
      </div>

      <div className="template-right">
        {profile.summary && (
          <div className="profile-summary">
            <h3>PROFILE</h3>
            <p>{profile.summary}</p>
          </div>
        )}
        {work.length > 0 && (
          <div className="template--one-work">
            <h3>WORK EXPERIENCE</h3>
            <ItemList className="work-list main-list">
              {work.map((exp) => {
                const roles = exp.roles;
                return (
                  <ListItem className="work-item" key={exp.id}>
                    <div className="work-heading">
                      <div className="work-title">
                        <h4>{exp.company}</h4>
                        <h5>{exp.position}</h5>
                      </div>
                      <p className="work-period">
                        {exp.startDate.split("-")[0] +
                          " - " +
                          exp.endDate.split("-")[0]}
                      </p>
                    </div>
                    <ItemList className="role-list sub-list">
                      {roles.map((role, i) => (
                        <ListItem className="role-item" key={i}>
                          {role}
                        </ListItem>
                      ))}
                    </ItemList>
                  </ListItem>
                );
              })}
            </ItemList>
          </div>
        )}

        {education.length > 0 && (
          <div className="template--one-education">
            <h3>EDUCATION</h3>
            <ItemList className="education-list main-list">
              {education.map((edu, index) => {
                return (
                  <ListItem key={index}>
                    {" "}
                    <div className="education-heading">
                      <div className="education-title">
                        <h4>{edu.degree}</h4>
                        <h5>{edu.school}</h5>
                      </div>
                      <p className="education-period">
                        {edu.startDate.split("-")[0] +
                          " - " +
                          edu.endDate.split("-")[0]}
                      </p>
                    </div>
                  </ListItem>
                );
              })}
            </ItemList>
          </div>
        )}
      </div>
    </section>
  );
}
