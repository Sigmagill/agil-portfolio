export default function DownloadCV({
  className = "cv-link",
}: {
  className?: string;
}) {
  return (
    <a
      id={className === "cv-link" ? "cv-download" : undefined}
      className={className}
      href="/cv.pdf"
      download="M-Agil-Asshofi-CV.pdf"
    >
      Download CV <span aria-hidden="true">↓</span>
    </a>
  );
}
