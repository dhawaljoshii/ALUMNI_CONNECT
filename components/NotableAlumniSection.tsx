"use client";

import { useState } from "react";
import { notableAlumni } from "@/lib/data";

export default function NotableAlumniSection({ compact = false }: { compact?: boolean }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="notable-grid">
      {notableAlumni.map((person) => {
        const isExpanded = expandedId === person.id;
        return (
          <div className="notable-card-wrap" key={person.id}>
            <article className="notable-card">
              <img
                src={`${basePath}${person.image}`}
                alt={`${person.name} — ${person.designation}`}
              />
              <div className="notable-card-body">
                <hgroup>
                  <h3>{person.name}</h3>
                  <p className="notable-role">{person.designation}</p>
                </hgroup>
                <p className={`notable-desc${!compact || isExpanded ? " expanded" : ""}`}>
                  {person.description}
                </p>
                <footer>
                  {compact && (
                    <button
                      type="button"
                      className="btn crimson"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedId(isExpanded ? null : person.id)}
                    >
                      {isExpanded ? "Show Less" : "View More"}
                    </button>
                  )}
                  <a
                    className={compact ? "btn ghost" : "btn crimson"}
                    href={person.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Official Profile
                  </a>
                </footer>
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}
