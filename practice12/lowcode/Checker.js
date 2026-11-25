// Appsmith JS Object "Checker" — paste into JS tab → New JS object → rename to Checker.
// Implements docs/CONTRACT.md. Reads widgets: StartPicker, DurationInput, BlockedSwitch.
export default {
  room: 'Room B-204',

  // Fictional, read-only bookings (local time). The table shows this list; check() never modifies it.
  bookings: [
    { id: 'BK-1', start: '2026-12-09T10:00:00', end: '2026-12-09T11:30:00', title: 'Robotics Club (fictional)' },
    { id: 'BK-2', start: '2026-12-10T14:00:00', end: '2026-12-10T15:00:00', title: 'Study Group A (fictional)' },
    { id: 'BK-3', start: '2026-12-14T09:00:00', end: '2026-12-14T10:00:00', title: 'Guest Lecture (fictional)' }
  ],

  pad (n) { return (n < 10 ? '0' : '') + n; },
  fmt (d) { return d.getFullYear() + '-' + this.pad(d.getMonth() + 1) + '-' + this.pad(d.getDate()) + ' ' + this.pad(d.getHours()) + ':' + this.pad(d.getMinutes()); },
  fmtTime (d) { return this.pad(d.getHours()) + ':' + this.pad(d.getMinutes()); },

  // Pure rule function (same order as the contract): validation -> blocked -> overlap -> available
  evaluate (startRaw, durationRaw, blocked, now) {
    // 1a. Start (AC1, AC6)
    const start = startRaw ? new Date(startRaw) : null;
    if (!start || isNaN(start.getTime())) {
      return { available: null, reasonCode: 'INVALID_START', message: 'Please enter a valid start date and time.' };
    }
    start.setSeconds(0, 0); // minute precision, like the code-based version
    if (start.getTime() <= now.getTime()) {
      return { available: null, reasonCode: 'START_NOT_FUTURE', message: 'Start time must be in the future.' };
    }
    // 1b. Duration (AC2, AC6): whole number 1..120, raw text from the Input widget
    const text = (durationRaw === null || durationRaw === undefined) ? '' : String(durationRaw).trim();
    const n = /^-?\d+$/.test(text) ? Number(text) : NaN;
    if (!(n >= 1 && n <= 120)) {
      return { available: null, reasonCode: 'INVALID_DURATION', message: 'Duration must be a whole number of minutes from 1 to 120.' };
    }
    const end = new Date(start.getTime() + n * 60000);
    // 2. Blocked (AC4)
    if (blocked === true) {
      return { available: false, reasonCode: 'ROOM_BLOCKED', message: this.room + ' is blocked and cannot be booked.' };
    }
    // 3. Overlap, half-open [start, end) (AC3)
    for (const b of this.bookings) {
      const bs = new Date(b.start), be = new Date(b.end);
      if (start < be && bs < end) {
        return { available: false, reasonCode: 'OVERLAP', message: 'Overlaps booking ' + b.id + ' (' + this.fmt(bs) + '–' + this.fmtTime(be) + ').' };
      }
    }
    // 4. Available (AC5)
    return { available: true, reasonCode: 'AVAILABLE', message: this.room + ' is available from ' + this.fmt(start) + ' to ' + this.fmtTime(end) + '.' };
  },

  async check () {
    const result = this.evaluate(StartPicker.selectedDate, DurationInput.text, BlockedSwitch.isSwitchedOn, new Date());
    // 3rd argument false = do NOT persist to localStorage (otherwise a stale result reappears after reload)
    await storeValue('result', result, false);
    return result;
  }
}
