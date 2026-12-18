// The illustration of the app's logging screen on the home page
export function PhoneMockup({ label }: { label: string }) {
  return (
    <div className="phone" aria-label={label}>
      <div className="phone-screen">
        <span className="phone-label">TODAY</span>
        <div className="phone-title">Gymgrind</div>
        <div className="workout-card">
          <strong>Bench Press</strong>
          <span>60 kg × 8 reps · 3 sets</span>
          <div className="progress"><i /></div>
        </div>
        <div className="workout-card">
          <strong>Lat Pulldown</strong>
          <span>45 kg × 10 reps · 3 sets</span>
          <div className="progress"><i className="progress-short" /></div>
        </div>
        <div className="workout-card">
          <strong>Rest timer</strong>
          <span>01:30 remaining</span>
        </div>
      </div>
    </div>
  )
}
