from __future__ import annotations

from typing import Literal, Optional

from pydantic import BaseModel, Field


PortfolioIconKey = Literal[
    "award",
    "braces",
    "cloud",
    "database",
    "layout-template",
    "server",
    "sparkles",
    "trending-up",
    "users",
    "zap",
]

ContactItemType = Literal["email", "phone", "location"]


class PersonSocial(BaseModel):
    github: str
    linkedin: str


class ResumeAsset(BaseModel):
    path: str
    downloadFilename: str


class Person(BaseModel):
    name: str
    roleTitle: str
    availabilityBadge: str
    footerTagline: str
    summary: str
    email: str
    phone: str
    location: str
    social: PersonSocial
    resume: ResumeAsset


class Career(BaseModel):
    startDate: str


class NavLink(BaseModel):
    id: str
    label: str
    href: str


class SkillCategory(BaseModel):
    id: str
    title: str
    icon: PortfolioIconKey
    skills: list[str]


class Project(BaseModel):
    id: str
    title: str
    description: str
    role: str
    responsibilities: list[str]
    technologies: list[str]
    icon: PortfolioIconKey
    featured: bool = False


class Achievement(BaseModel):
    id: str
    title: str
    description: str
    metrics: str
    badge: str
    icon: PortfolioIconKey


class ExperienceEntry(BaseModel):
    id: str
    company: str
    position: str
    period: str
    description: str


class Certification(BaseModel):
    id: str
    title: str
    issuer: str
    description: str
    file: str


class Blog(BaseModel):
    id: str
    title: str
    platform: str
    description: str
    tags: list[str]
    url: str


class ContactItem(BaseModel):
    id: str
    type: ContactItemType
    label: str
    value: str
    href: Optional[str] = None


class SocialLink(BaseModel):
    id: str
    label: str
    href: str


class ContactSection(BaseModel):
    items: list[ContactItem]
    social: list[SocialLink]


class SectionCopy(BaseModel):
    eyebrow: Optional[str] = None
    title: str
    subtitle: Optional[str] = None


class ExperienceTimelineSection(BaseModel):
    title: str


class PortfolioSections(BaseModel):
    skills: SectionCopy
    projects: SectionCopy
    experienceImpact: SectionCopy
    experienceTimeline: ExperienceTimelineSection
    certifications: SectionCopy
    blogs: SectionCopy
    contact: SectionCopy


class Portfolio(BaseModel):
    person: Person
    career: Career
    sections: PortfolioSections
    navigation: list[NavLink] = Field(default_factory=list)
    skillCategories: list[SkillCategory] = Field(default_factory=list)
    projects: list[Project] = Field(default_factory=list)
    achievements: list[Achievement] = Field(default_factory=list)
    experience: list[ExperienceEntry] = Field(default_factory=list)
    certifications: list[Certification] = Field(default_factory=list)
    blogs: list[Blog] = Field(default_factory=list)
    contact: ContactSection