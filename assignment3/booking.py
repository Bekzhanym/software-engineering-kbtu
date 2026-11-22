DAY_END = 1440
MAX_DURATION = 120


def can_book(start, end, now, blocked, existing):
    """Return True if a booking from start to end (minutes after midnight) is allowed.

    Rules:
    - the room must not be blocked;
    - 0 <= start < end <= DAY_END and start > now;
    - the duration end - start is at most MAX_DURATION minutes;
    - the request must not overlap any (s, e) in existing; intervals that
      only touch at an endpoint do not overlap.

    Inputs are never modified. Any invalid request returns False.
    """
    if blocked:
        return False
    if not (0 <= start < end <= DAY_END):
        return False
    if not (start > now):
        return False
    if end - start > MAX_DURATION:
        return False
    for s, e in existing:
        if start < e and s < end:
            return False
    return True