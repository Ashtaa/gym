import React, { useState, useEffect, useRef } from "react";

const originalWorkouts = [
  {
    title: "Cardio Blast",
    videoUrl: "https://www.youtube.com/embed/ml6cT4AZdqI?enablejsapi=1&autoplay=1",
    exercises: [
      { name: "High Knees", duration: 10 },
      { name: "Burpees", duration: 10 },
    ],
  },
  {
    title: "Core Killer",
    videoUrl: "https://www.youtube.com/embed/1919eTCoESo?enablejsapi=1&autoplay=1",
    exercises: [
      { name: "Plank", duration: 10 },
      { name: "Bicycle Crunches", duration: 10 },
    ],
  },
  {
    title: "Leg Day",
    videoUrl: "https://www.youtube.com/embed/XaJzVzQXq4Q?enablejsapi=1&autoplay=1",
    exercises: [
      { name: "Squats", duration: 10 },
      { name: "Lunges", duration: 10 },
    ],
  },
];

const addBreaksToExercises = (exercises) => {
  const updated = [];
  exercises.forEach((exercise, index) => {
    updated.push(exercise);
    if (index < exercises.length - 1) {
      updated.push({ name: "Break", duration: 10, isBreak: true });
    }
  });
  return updated;
};

const WorkoutVideoPage = () => {
  const [workoutIndex, setWorkoutIndex] = useState(0);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const iframeRef = useRef(null);

  const currentWorkout = originalWorkouts[workoutIndex];
  const exercises = addBreaksToExercises(currentWorkout.exercises);
  const currentExercise = exercises[exerciseIndex];
  const [timeLeft, setTimeLeft] = useState(currentExercise.duration);

  useEffect(() => {
    const checkVideo = () => {
      const iframe = iframeRef.current;
      if (!iframe) return;
      const player = new window.YT.Player(iframe, {
        events: {
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.PLAYING) {
              setIsRunning(true);
            }
          },
        },
      });
    };

    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
      tag.onload = () => {
        window.onYouTubeIframeAPIReady = checkVideo;
      };
    } else {
      checkVideo();
    }
  }, [workoutIndex]);

  useEffect(() => {
    let timer = null;
    if (isRunning) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev > 1) return prev - 1;
          clearInterval(timer);
          setTimeout(() => handleNextStep(), 500);
          return 0;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning, exerciseIndex, workoutIndex]);

  const handleNextStep = () => {
    if (exerciseIndex < exercises.length - 1) {
      const next = exerciseIndex + 1;
      setExerciseIndex(next);
      setTimeLeft(exercises[next].duration);
    } else if (workoutIndex < originalWorkouts.length - 1) {
      const nextWorkout = workoutIndex + 1;
      setWorkoutIndex(nextWorkout);
      setExerciseIndex(0);
      setTimeLeft(addBreaksToExercises(originalWorkouts[nextWorkout].exercises)[0].duration);
    } else {
      alert("🏋 You’ve completed all workouts!");
      setIsRunning(false);
    }
  };

  const handlePrevWorkout = () => {
    if (workoutIndex > 0) {
      const prev = workoutIndex - 1;
      setWorkoutIndex(prev);
      setExerciseIndex(0);
      setTimeLeft(addBreaksToExercises(originalWorkouts[prev].exercises)[0].duration);
      setIsRunning(false);
    }
  };

  const handleNextWorkout = () => {
    if (workoutIndex < originalWorkouts.length - 1) {
      const next = workoutIndex + 1;
      setWorkoutIndex(next);
      setExerciseIndex(0);
      setTimeLeft(addBreaksToExercises(originalWorkouts[next].exercises)[0].duration);
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setExerciseIndex(0);
    setTimeLeft(exercises[0].duration);
    setIsRunning(false);
  };

  const formatTime = (time) => {
    const mins = String(Math.floor(time / 60)).padStart(2, "0");
    const secs = String(time % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center px-4 py-8">
      <h1 className="text-4xl font-bold mb-6 text-orange-500">🔥 Guided Workout Series</h1>

      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={handlePrevWorkout}
          disabled={workoutIndex === 0}
          className="bg-gray-800 text-white px-4 py-2 rounded-xl hover:bg-gray-700 disabled:opacity-50"
        >
          ⬅ Prev
        </button>

        <span className="text-lg font-semibold text-orange-300">{currentWorkout.title}</span>

        <button
          onClick={handleNextWorkout}
          disabled={workoutIndex === originalWorkouts.length - 1}
          className="bg-gray-800 text-white px-4 py-2 rounded-xl hover:bg-gray-700 disabled:opacity-50"
        >
          Next ➡
        </button>
      </div>

      {!currentExercise.isBreak && (
        <div className="w-full max-w-xl aspect-video mb-4">
          <iframe
            ref={iframeRef}
            src={currentWorkout.videoUrl}
            title={currentWorkout.title}
            className="w-full h-full rounded-xl"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </div>
      )}

      {currentExercise.isBreak && (
        <p className="text-orange-200 text-xl my-4">🧘 Take a 10 second break!</p>
      )}

      <p className="text-orange-300">Step {exerciseIndex + 1} of {exercises.length}</p>

      <h2 className={`text-3xl font-bold my-2 ${currentExercise.isBreak ? "text-orange-100" : "text-white"}`}>
        {currentExercise.name}
      </h2>

      <div className="text-5xl font-mono mb-6 text-orange-200">{formatTime(timeLeft)}</div>

      <div className="flex gap-4">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-xl"
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          onClick={handleReset}
          className="bg-white text-black px-6 py-2 rounded-xl hover:bg-gray-200"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default WorkoutVideoPage;
