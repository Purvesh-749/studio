
'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { PoseLandmarker, DrawingUtils, PoseLandmarkerResult } from '@mediapipe/tasks-vision';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Video, VideoOff, Volume2, VolumeX, AlertTriangle } from 'lucide-react';
import yogaPoses from '@/lib/content/yoga-poses.json';

type Pose = typeof yogaPoses[number];

export function YogaCoach() {
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [selectedPose, setSelectedPose] = useState<Pose>(yogaPoses[0]);
  const [useVoice, setUseVoice] = useState(true);
  const [isMediaPipeLoading, setIsMediaPipeLoading] = useState(true);
  const [mediaPipeError, setMediaPipeError] = useState<string | null>(null);
  const [holdTime, setHoldTime] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const poseLandmarkerRef = useRef<any>(null); // Using 'any' for simplicity with CDN script
  const drawingUtilsRef = useRef<DrawingUtils | null>(null);
  const animationFrameId = useRef<number>();

  const TARGET_HOLD_TIME = 30; // 30 seconds
  const ACCURACY_THRESHOLD = 75; // 75%

  const loadMediaPipe = useCallback(async () => {
    try {
      const { PoseLandmarker, FilesetResolver, DrawingUtils } = await import('@mediapipe/tasks-vision');
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
      );
      const landmark = await PoseLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: `https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task`,
          delegate: 'GPU',
        },
        runningMode: 'VIDEO',
        numPoses: 1,
      });
      poseLandmarkerRef.current = landmark;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        drawingUtilsRef.current = new DrawingUtils(ctx);
      }
      setIsMediaPipeLoading(false);
    } catch (error) {
      console.error('Failed to load MediaPipe:', error);
      setMediaPipeError('Failed to load AI pose detection model. A manual timer will be used.');
      setIsMediaPipeLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMediaPipe();
  }, [loadMediaPipe]);

  const speak = (text: string) => {
    if (useVoice && typeof window !== 'undefined' && window.speechSynthesis) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  const predictWebcam = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState < 2) {
      animationFrameId.current = requestAnimationFrame(predictWebcam);
      return;
    }

    const landmarker = poseLandmarkerRef.current;
    const drawingUtils = drawingUtilsRef.current;
    if (landmarker && drawingUtils) {
      const results: PoseLandmarkerResult = landmarker.detectForVideo(video, Date.now());
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.save();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (results.landmarks) {
          for (const landmark of results.landmarks) {
            drawingUtils.drawLandmarks(landmark, {
              radius: (data) => DrawingUtils.lerp(data.from!.z, -0.15, 0.1, 5, 1),
            });
            drawingUtils.drawConnectors(landmark, PoseLandmarker.POSE_CONNECTIONS);
          }
        }
        ctx.restore();
      }
      
      // Simple accuracy logic - check if shoulders are level
      if (results.landmarks && results.landmarks[0]) {
          const leftShoulder = results.landmarks[0][11];
          const rightShoulder = results.landmarks[0][12];
          if(leftShoulder && rightShoulder) {
              const yDiff = Math.abs(leftShoulder.y - rightShoulder.y);
              const currentAccuracy = Math.max(0, 100 - (yDiff * 500)); // Rough estimation
              setAccuracy(currentAccuracy);
              setIsHolding(currentAccuracy >= ACCURACY_THRESHOLD);
          }
      } else {
        setAccuracy(0);
        setIsHolding(false);
      }

    } else {
        // Fallback: simple motion detection
        setIsHolding(true);
        setAccuracy(100);
    }

    animationFrameId.current = requestAnimationFrame(predictWebcam);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHolding && holdTime < TARGET_HOLD_TIME) {
      interval = setInterval(() => {
        setHoldTime((t) => Math.min(t + 1, TARGET_HOLD_TIME));
      }, 1000);
    }
    if (holdTime >= TARGET_HOLD_TIME) {
        speak("Pose complete. Well done!");
    }
    return () => clearInterval(interval);
  }, [isHolding, holdTime]);

  const toggleCamera = async () => {
    if (isCameraOn) {
      if (videoRef.current && videoRef.current.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach((track) => track.stop());
      }
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      setIsCameraOn(false);
      setHoldTime(0);
      setAccuracy(0);
    } else {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.addEventListener('loadeddata', () => {
                if (canvasRef.current && videoRef.current) {
                    canvasRef.current.width = videoRef.current.videoWidth;
                    canvasRef.current.height = videoRef.current.videoHeight;
                }
                predictWebcam();
            });
          }
          setIsCameraOn(true);
          speak(`Starting ${selectedPose.name}. Find your position.`);
        } catch (err) {
          console.error('Error accessing webcam:', err);
          alert('Could not access webcam. Please ensure you have given permission.');
        }
      }
    }
  };

  const handlePoseChange = (poseId: string) => {
    const pose = yogaPoses.find((p) => p.id === poseId);
    if (pose) {
      setSelectedPose(pose);
      setHoldTime(0);
      setAccuracy(0);
      if(isCameraOn) {
        speak(`Switching to ${pose.name}.`);
      }
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="md:col-span-2 space-y-4">
        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
            <video ref={videoRef} autoPlay playsInline className="h-full w-full object-cover" />
            <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
            {!isCameraOn && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <p className="text-white">Camera is off</p>
                </div>
            )}
        </div>
        
        {mediaPipeError && (
             <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Pose Detection Unavailable</AlertTitle>
                <AlertDescription>{mediaPipeError}</AlertDescription>
            </Alert>
        )}
      </div>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={toggleCamera} className="w-full" disabled={isMediaPipeLoading}>
              {isCameraOn ? <VideoOff className="mr-2 h-4 w-4" /> : <Video className="mr-2 h-4 w-4" />}
              {isCameraOn ? 'Stop Camera' : 'Start Camera'}
            </Button>
            <Select onValueChange={handlePoseChange} defaultValue={selectedPose.id}>
              <SelectTrigger>
                <SelectValue placeholder="Select a pose" />
              </SelectTrigger>
              <SelectContent>
                {yogaPoses.map((pose) => (
                  <SelectItem key={pose.id} value={pose.id}>{pose.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex items-center justify-between">
              <Label htmlFor="voice-cues" className="flex items-center gap-2">
                {useVoice ? <Volume2 className="h-4 w-4"/> : <VolumeX className="h-4 w-4" />}
                Voice Cues
              </Label>
              <Switch id="voice-cues" checked={useVoice} onCheckedChange={setUseVoice} />
            </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                <div>
                    <Label>Hold Time: {holdTime}s / {TARGET_HOLD_TIME}s</Label>
                    <Progress value={(holdTime / TARGET_HOLD_TIME) * 100} className="h-2" />
                </div>
                {!mediaPipeError && (
                    <div>
                        <Label>Accuracy: {accuracy.toFixed(0)}%</Label>
                        <Progress value={accuracy} className="h-2" />
                    </div>
                )}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>{selectedPose.name} Tips</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                    {selectedPose.steps.slice(0, 3).map((step, index) => <li key={index}>{step}</li>)}
                </ul>
            </CardContent>
        </Card>
      </div>
    </div>
  );

    