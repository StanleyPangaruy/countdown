// Server clock, so the countdown is right even if the YoloBox clock is off.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ now: Date.now() });
};
