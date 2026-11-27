
export default function FlightLoading() {
  return (
    <div className="flight-loading" role="status" aria-live="polite">
      <div className="flight-loading__icon">✈</div>

      <div className="flight-loading__track">
        <div className="flight-loading__progress" />
      </div>

      <p>در حال دریافت اطلاعات پروازها...</p>
      <span>لطفاً چند لحظه صبر کنید</span>
    </div>
  );
}
