export default function BrandLogo({ variant = 'image' }) {
  return (
    <span className="brand-link">
      {variant === 'image' ? (
        <span className="brand-mark brand-mark-img" aria-hidden="true">
          <img src="/images/reel-steel-logo.jpg" alt="" />
        </span>
      ) : (
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="42" height="42" fill="none">
            <path
              d="M32 5L55 18.2V45.8L32 59L9 45.8V18.2L32 5Z"
              fill="#171B21"
              stroke="#E07A2F"
              strokeWidth="2.5"
            />
            <path
              d="M21 43V21H31.5C35.8 21 38.5 23.4 38.5 27.2C38.5 30.1 36.9 32.1 34.4 32.9L39.6 43H34L29.5 33.8H26V43H21ZM26 29.6H30.9C32.7 29.6 33.7 28.7 33.7 27.2C33.7 25.8 32.7 24.9 30.9 24.9H26V29.6Z"
              fill="#F4F2EE"
            />
            <circle cx="43.5" cy="18.5" r="2.2" fill="#F2994A" />
            <path
              d="M44 17L47.5 13M48 22L52.5 21M42.5 13.5L43 9.5"
              stroke="#F2994A"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      )}
      <span className="brand-text">
        <span className="brand-name">Reel Steel</span>
        <span className="brand-sub">Welding &amp; Fabrication</span>
      </span>
    </span>
  )
}
