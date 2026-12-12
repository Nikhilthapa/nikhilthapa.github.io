from __future__ import annotations

from dataclasses import dataclass
from datetime import date

from app.models.portfolio import Portfolio


@dataclass(frozen=True)
class ContentChunk:
    id: str
    source_type: str
    title: str
    text: str


def _years_of_experience_label(start_date_iso: str) -> str:
    start = date.fromisoformat(start_date_iso)
    today = date.today()
    raw_years = (today - start).days / 365.25
    rounded_to_half = int(raw_years * 2) / 2
    value = (
        str(int(rounded_to_half))
        if rounded_to_half == int(rounded_to_half)
        else f"{rounded_to_half:.1f}"
    )
    return f"{value}+ years"


def build_chunks(portfolio: Portfolio) -> list[ContentChunk]:
    chunks: list[ContentChunk] = []
    person = portfolio.person
    years = _years_of_experience_label(portfolio.career.startDate)
    summary = person.summary.replace("{yearsOfExperience}", years)

    chunks.append(
        ContentChunk(
            id="person-bio",
            source_type="person",
            title=person.name,
            text=(
                f"{person.name} — {person.roleTitle}. {person.availabilityBadge}. "
                f"{summary} Contact: {person.email}, {person.phone}, {person.location}. "
                f"GitHub: {person.social.github}. LinkedIn: {person.social.linkedin}."
            ),
        )
    )

    for category in portfolio.skillCategories:
        skills = ", ".join(category.skills)
        chunks.append(
            ContentChunk(
                id=category.id,
                source_type="skills",
                title=category.title,
                text=f"Skills — {category.title}: {skills}.",
            )
        )

    for project in portfolio.projects:
        responsibilities = " ".join(project.responsibilities)
        tech = ", ".join(project.technologies)
        featured = " Featured AI project." if project.featured else ""
        chunks.append(
            ContentChunk(
                id=project.id,
                source_type="project",
                title=project.title,
                text=(
                    f"Project: {project.title}. Role: {project.role}.{featured} "
                    f"{project.description} Responsibilities: {responsibilities} "
                    f"Technologies: {tech}."
                ),
            )
        )

    for achievement in portfolio.achievements:
        chunks.append(
            ContentChunk(
                id=achievement.id,
                source_type="achievement",
                title=achievement.title,
                text=(
                    f"Achievement ({achievement.badge}): {achievement.title}. "
                    f"{achievement.description} Metric: {achievement.metrics}."
                ),
            )
        )

    for job in portfolio.experience:
        chunks.append(
            ContentChunk(
                id=job.id,
                source_type="experience",
                title=f"{job.position} @ {job.company}",
                text=(
                    f"Experience: {job.position} at {job.company} ({job.period}). "
                    f"{job.description}"
                ),
            )
        )

    for cert in portfolio.certifications:
        chunks.append(
            ContentChunk(
                id=cert.id,
                source_type="certification",
                title=cert.title,
                text=(
                    f"Certification: {cert.title} by {cert.issuer}. {cert.description}"
                ),
            )
        )

    for blog in portfolio.blogs:
        tags = ", ".join(blog.tags)
        chunks.append(
            ContentChunk(
                id=blog.id,
                source_type="blog",
                title=blog.title,
                text=(
                    f"Blog ({blog.platform}): {blog.title}. {blog.description} "
                    f"Tags: {tags}. URL: {blog.url}."
                ),
            )
        )

    return chunks