// Small flag images from flagcdn.com (free, no account).
export default function Flag({ code, width = 40 }) {
  return (
    <img
      className="flag"
      src={`https://flagcdn.com/w80/${code}.png`}
      alt=""
      width={width}
      height={Math.round(width * 0.7)}
      style={{ objectFit: 'cover' }}
    />
  )
}
