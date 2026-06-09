"use client";

class VoiceService {
  private recognition: any;
  private synthesis: any;

  constructor() {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.lang = 'en-US';
      }
      this.synthesis = window.speechSynthesis;
    }
  }

  startListening(onResult: (text: string) => void) {
    if (!this.recognition) return;
    this.recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      onResult(text);
    };
    this.recognition.start();
  }

  speak(text: string) {
    if (!this.synthesis) return;
    const utterance = new SpeechUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    this.synthesis.speak(utterance);
  }
}

export const voiceService = new VoiceService();
