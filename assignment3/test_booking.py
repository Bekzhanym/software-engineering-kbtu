import unittest

from booking import can_book


class TestCanBook(unittest.TestCase):
    def setUp(self):
        self.now = 540
        self.blocked = False
        self.existing = [(600, 660)]

    def book(self, start, end, blocked=None, existing=None):
        if blocked is None:
            blocked = self.blocked
        if existing is None:
            existing = self.existing
        return can_book(start, end, self.now, blocked, existing)

    # AC1
    def test_ac1_starts_at_now_rejected(self):
        self.assertIs(self.book(540, 570), False)

    def test_ac1_starts_before_now_rejected(self):
        self.assertIs(self.book(500, 560), False)

    def test_ac1_reversed_interval_rejected(self):
        self.assertIs(self.book(720, 660), False)

    def test_ac1_zero_length_rejected(self):
        self.assertIs(self.book(700, 700), False)

    def test_ac1_ends_at_day_end_allowed(self):
        self.assertIs(self.book(1320, 1440), True)

    def test_ac1_past_day_end_rejected(self):
        self.assertIs(self.book(1400, 1441), False)

    # AC2
    def test_ac2_exactly_120_minutes_allowed(self):
        self.assertIs(self.book(720, 840), True)

    def test_ac2_121_minutes_rejected(self):
        self.assertIs(self.book(720, 841), False)

    # AC3
    def test_ac3_blocked_rejected(self):
        self.assertIs(self.book(660, 720, blocked=True), False)

    # AC4
    def test_ac4_touching_end_allowed(self):
        self.assertIs(self.book(660, 720), True)

    def test_ac4_partial_overlap_rejected(self):
        self.assertIs(self.book(630, 690), False)

    def test_ac4_request_contains_booking_rejected(self):
        self.assertIs(self.book(590, 670), False)

    def test_ac4_multiple_bookings_gap_allowed(self):
        existing = [(600, 660), (780, 840)]
        self.assertIs(self.book(660, 780, existing=existing), True)

    def test_ac4_multiple_bookings_overlap_rejected(self):
        existing = [(600, 660), (780, 840)]
        self.assertIs(self.book(700, 800, existing=existing), False)

    # AC5
    def test_ac5_inputs_unchanged(self):
        existing = [(600, 660)]
        before = list(existing)
        can_book(660, 720, self.now, self.blocked, existing)
        self.assertEqual(existing, before)


if __name__ == "__main__":
    unittest.main()