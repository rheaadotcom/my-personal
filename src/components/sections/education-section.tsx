import { BookOpen, GraduationCap } from "lucide-react";
import { educationItems } from "@/data/education";
import { TimelineCard, TimelineEntry } from "@/components/ui/timeline-card";

export function EducationSection() {
  return (
    <section
      className="education-section"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="education-container">
        <header className="education-heading">
          <p className="education-eyebrow">
            <span className="eyebrow-dot" />
            ACADEMIC BACKGROUND
          </p>
          <h2 id="education-title">
            Education &amp; <span>learning.</span>
          </h2>
          <p className="education-intro">
            Building a strong foundation in computer science through formal
            study and hands-on engineering challenges.
          </p>
        </header>

        <TimelineCard>
          {educationItems.map((item, index) => {
            const icon =
              item.type === "undergraduate" ? (
                <GraduationCap size={20} strokeWidth={1.8} />
              ) : (
                <BookOpen size={20} strokeWidth={1.8} />
              );
            return (
              <TimelineEntry
                key={item.id}
                icon={icon}
                isLast={index === educationItems.length - 1}
                labelledBy={`${item.id}-title`}
              >
                <div className="education-entry">
                  <p className="education-institution">
                    <span className="education-institution-name">
                      {item.institution}
                    </span>
                    <span className="education-location">
                      {" "}· {item.location}
                    </span>
                  </p>
                  <h3 id={`${item.id}-title`} className="education-degree">
                    {item.degree}
                  </h3>
                  <p className="education-period">
                    {item.period}
                    {item.resultLabel === "Expected graduation" &&
                      ` · Expected graduation ${item.result}`}
                  </p>
                  <p className="education-stream">
                    {item.stream}
                    {item.resultLabel === "Percentage" &&
                      ` · Percentage: ${item.result}`}
                  </p>
                </div>
              </TimelineEntry>
            );
          })}
        </TimelineCard>
      </div>
    </section>
  );
}
