"""Zero-dependency Python helper for Kavel motion video prompt planning."""
from dataclasses import dataclass

PRESETS = {
    "dolly_in": ("slow dolly-in at eye level", "subtle room tone with gentle natural ambience"),
    "orbit_360": ("smooth 180-degree orbital pan around subject", "crisp foley and atmospheric breeze"),
    "handheld_doc": ("natural handheld documentary tracking shot", "authentic environmental street sound"),
    "macro_reveal": ("steady macro pull-back reveal with shallow depth of field", "soft tactile foley soundscape"),
}

@dataclass
class MotionPrompt:
    prompt: str
    preset: str
    aspect: str
    duration_sec: int
    studio_url: str = "https://www.kavel.ai/video/seedance-1-5-pro"

def build_motion_prompt(subject: str, action: str = "natural motion", preset: str = "dolly_in", aspect: str = "16:9", duration_sec: int = 5) -> MotionPrompt:
    if not subject or not subject.strip():
        raise ValueError("subject is required")
    key = preset if preset in PRESETS else "dolly_in"
    cam, audio = PRESETS[key]
    dur = max(3, min(15, int(duration_sec)))
    text = f"{subject.strip()}, {action.strip()}. Camera: {cam}. Sound: {audio}. Aspect: {aspect}, Duration: {dur}s, crisp temporal consistency."
    return MotionPrompt(prompt=text, preset=key, aspect=aspect, duration_sec=dur)
