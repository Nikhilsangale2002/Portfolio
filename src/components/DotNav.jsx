// Shared testimonial-style carousel indicator: dots you can click, active one widens into a pill.
const DotNav = ({ count, active, onChange, labelPrefix = "Item " }) => (
  <div className="flex items-center gap-2">
    {Array.from({ length: count }).map((_, i) => (
      <button
        key={i}
        type="button"
        onClick={() => onChange(i)}
        aria-label={`${labelPrefix}${i + 1}`}
        aria-current={active === i}
        className={`h-2 rounded-full transition-all duration-400 ${
          active === i ? "w-8 bg-primary" : "w-2 bg-muted-foreground/25 hover:bg-muted-foreground/50"
        }`}
      />
    ))}
  </div>
)

export default DotNav
