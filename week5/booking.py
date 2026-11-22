def can_book(start, end, now, blocked, existing):
    """Return whether the booking request is allowed."""
    if blocked:
        return False

    if start < 0 or end > 1440 or start >= end or start <= now:
        return False

           # AC1. start < 0 is already implied by start <= now (now >= 0),
       # but kept so the code mirrors the rule exactly.
       
    if end - start > 120:
        return False

    for booked_start, booked_end in existing:
        if start < booked_end and booked_start < end:
            return False

    return True
