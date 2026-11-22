def can_book(start, end, now, blocked, existing):
    """Return True if a booking from start to end (minutes after midnight) is allowed.

    Rules:
    - the room must not be blocked;
    - 0 <= start < end <= 1440 and start > now;
    - the duration end - start is at most 120 minutes;
    - the request must not overlap any (s, e) in existing; intervals that
      only touch at an endpoint do not overlap.

    Inputs are never modified. Any invalid request returns False.
    """
    if blocked:
        return False
    if not (0 <= start < end <= 1440):
        return False
    if not (start > now):
        return False
    if end - start > 120:
        return False
    for s, e in existing:
        if start < e and s < end:
            return False
    return True
