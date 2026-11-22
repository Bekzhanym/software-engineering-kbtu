import unittest

from booking import can_book


NOW = 540
BLOCKED = False


def existing_default():
    """Fresh copy of the default bookings for each test."""
    return [(600, 660)]


class TestRequiredCases(unittest.TestCase):
    def test_touching_end_of_existing_is_allowed(self):
        self.assertIs(can_book(660, 720, NOW, BLOCKED, existing_default()), True)

    def test_overlap_is_rejected(self):
        self.assertIs(can_book(630, 690, NOW, BLOCKED, existing_default()), False)

    def test_blocked_room_is_rejected(self):
        self.assertIs(can_book(660, 720, NOW, True, existing_default()), False)

    def test_exactly_120_minutes_is_allowed(self):
        self.assertIs(can_book(720, 840, NOW, BLOCKED, existing_default()), True)

    def test_121_minutes_is_rejected(self):
        self.assertIs(can_book(720, 841, NOW, BLOCKED, existing_default()), False)

    def test_starting_at_now_is_rejected(self):
        self.assertIs(can_book(540, 570, NOW, BLOCKED, existing_default()), False)


class TestNowBoundary(unittest.TestCase):
    def test_one_minute_after_now_is_allowed(self):
        self.assertIs(can_book(541, 570, NOW, BLOCKED, existing_default()), True)

    def test_before_now_is_rejected(self):
        self.assertIs(can_book(500, 530, NOW, BLOCKED, existing_default()), False)


class TestIntervalShape(unittest.TestCase):
    def test_zero_length_is_rejected(self):
        self.assertIs(can_book(700, 700, NOW, BLOCKED, existing_default()), False)

    def test_reversed_is_rejected(self):
        self.assertIs(can_book(760, 700, NOW, BLOCKED, existing_default()), False)


class TestDayLimits(unittest.TestCase):
    def test_start_at_zero_is_rejected_because_not_after_now(self):
        # now is at least 0, so start=0 can never be strictly after now.
        self.assertIs(can_book(0, 60, 0, BLOCKED, []), False)

    def test_start_just_below_zero_is_rejected(self):
        self.assertIs(can_book(-1, 60, 0, BLOCKED, []), False)

    def test_start_just_after_now_zero_is_allowed(self):
        self.assertIs(can_book(1, 60, 0, BLOCKED, []), True)

    def test_end_at_1440_is_allowed(self):
        self.assertIs(can_book(1380, 1440, NOW, BLOCKED, existing_default()), True)

    def test_end_just_past_1440_is_rejected(self):
        self.assertIs(can_book(1380, 1441, NOW, BLOCKED, existing_default()), False)


class TestExistingBookings(unittest.TestCase):
    def test_no_bookings_is_allowed(self):
        self.assertIs(can_book(630, 690, NOW, BLOCKED, []), True)

    def test_touching_start_of_existing_is_allowed(self):
        self.assertIs(can_book(570, 600, NOW, BLOCKED, existing_default()), True)

    def test_one_minute_overlap_is_rejected(self):
        self.assertIs(can_book(659, 720, NOW, BLOCKED, existing_default()), False)

    def test_new_inside_existing_is_rejected(self):
        self.assertIs(can_book(620, 640, NOW, BLOCKED, existing_default()), False)

    def test_existing_inside_new_is_rejected(self):
        self.assertIs(can_book(590, 670, NOW, BLOCKED, existing_default()), False)

    def test_identical_booking_is_rejected(self):
        self.assertIs(can_book(600, 660, NOW, BLOCKED, existing_default()), False)

    def test_several_unsorted_conflict_only_in_last_is_rejected(self):
        existing = [(900, 960), (700, 720), (600, 660)]
        self.assertIs(can_book(630, 690, NOW, BLOCKED, existing), False)

    def test_several_unsorted_no_conflict_is_allowed(self):
        existing = [(900, 960), (720, 780), (600, 660)]
        self.assertIs(can_book(660, 720, NOW, BLOCKED, existing), True)

    def test_booking_started_before_now_still_blocks(self):
        self.assertIs(can_book(550, 600, NOW, BLOCKED, [(500, 560)]), False)


class TestNoMutation(unittest.TestCase):
    def test_existing_unchanged_after_call(self):
        existing = [(900, 960), (700, 720), (600, 660)]
        snapshot = list(existing)
        can_book(630, 690, NOW, BLOCKED, existing)
        self.assertEqual(existing, snapshot)

    def test_existing_unchanged_after_successful_call(self):
        existing = [(900, 960), (720, 780), (600, 660)]
        snapshot = list(existing)
        can_book(660, 720, NOW, BLOCKED, existing)
        self.assertEqual(existing, snapshot)


if __name__ == "__main__":
    unittest.main()