# import cv2
# from ultralytics import YOLO

# # Load YOLOv8 small model pretrained on COCO
# model = YOLO("yolov8s.pt")

# # Open video or camera (0 = webcam, or replace with video path)
# cap = cv2.VideoCapture(0)

# # Open a log file to save results
# log_file = open("elephant_detection_log.txt", "w")

# while True:
#     ret, frame = cap.read()
#     if not ret:
#         break

#     # Run YOLOv8 inference
#     results = model(frame, verbose=False)

#     elephant_detected = 0  # Default = 0 (not detected)

#     # Loop through detections
#     for r in results:
#         for box in r.boxes:
#             cls_id = int(box.cls[0])   # class id
#             label = model.names[cls_id]

#             # Only keep elephants
#             if label == "elephant":
#                 elephant_detected = 1  # Elephant found
#                 # Get coordinates
#                 x1, y1, x2, y2 = map(int, box.xyxy[0])
#                 conf = float(box.conf[0])

#                 # Draw bounding box
#                 cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
#                 cv2.putText(frame, f"{label} {conf:.2f}",
#                             (x1, y1 - 10),
#                             cv2.FONT_HERSHEY_SIMPLEX,
#                             0.7, (0, 255, 0), 2)

#     # Print to console
#     print(elephant_detected)

#     # Write to log file
#     log_file.write(str(elephant_detected) + "\n")

#     # Show output
#     cv2.imshow("Elephant Detection", frame)

#     # Press 'q' to quit
#     if cv2.waitKey(1) & 0xFF == ord("q"):
#         break

# cap.release()
# log_file.close()
# cv2.destroyAllWindows()





# import cv2
# import time
# import requests
# from ultralytics import YOLO

# # Load model
# model = YOLO("yolov8s.pt")

# # Open webcam
# cap = cv2.VideoCapture(0)

# recording = False
# start_time = None
# frames = []

# fps = int(cap.get(cv2.CAP_PROP_FPS)) or 20

# while True:
#     ret, frame = cap.read()
#     if not ret:
#         break

#     results = model(frame, verbose=False)

#     elephant_detected = False

#     # 🔥 DETECTION + BOUNDING BOX
#     for r in results:
#         for box in r.boxes:
#             cls_id = int(box.cls[0])
#             label = model.names[cls_id]
#             conf = float(box.conf[0])

#             if label == "elephant" and conf > 0.5:
#                 elephant_detected = True

#                 # Get box coordinates
#                 x1, y1, x2, y2 = map(int, box.xyxy[0])

#                 # Draw bounding box
#                 cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)

#                 # Draw label
#                 cv2.putText(frame,
#                             f"{label} {conf:.2f}",
#                             (x1, y1 - 10),
#                             cv2.FONT_HERSHEY_SIMPLEX,
#                             0.7,
#                             (0, 255, 0),
#                             2)

#     # 🎥 START RECORDING
#     if elephant_detected and not recording:
#         recording = True
#         start_time = time.time()
#         frames = []
#         print("🎥 Recording started")

#     # 🎥 RECORD FRAMES
#     if recording:
#         frames.append(frame)

#         # ⏱ Stop after 4 seconds
#         if time.time() - start_time >= 4:
#             recording = False

#             filename = f"clip_{int(time.time())}.mp4"
#             height, width, _ = frames[0].shape

#             out = cv2.VideoWriter(
#                 filename,
#                 cv2.VideoWriter_fourcc(*'mp4v'),
#                 fps,
#                 (width, height)
#             )

#             for f in frames:
#                 out.write(f)

#             out.release()

#             print("📤 Sending to backend...")

#             try:
#                 files = {'video': open(filename, 'rb')}
#                 response = requests.post("http://localhost:5000/upload", files=files)

#                 print("✅ Backend response:", response.json())

#             except Exception as e:
#                 print("❌ Error sending to backend:", e)

#     # Show video
#     cv2.imshow("Elephant Detection", frame)

#     # Press Q to exit
#     if cv2.waitKey(1) & 0xFF == ord("q"):
#         break

# cap.release()
# cv2.destroyAllWindows()









# import cv2
# import time
# import requests
# from ultralytics import YOLO

# # Load YOLO model
# model = YOLO("yolov8s.pt")

# # Open webcam
# cap = cv2.VideoCapture(0)

# recording = False
# start_time = None
# frames = []

# fps = int(cap.get(cv2.CAP_PROP_FPS)) or 20

# while True:
#     ret, frame = cap.read()
#     if not ret:
#         break

#     results = model(frame, verbose=False)

#     elephant_detected = False

#     # 🔥 DETECTION + BOUNDING BOX
#     for r in results:
#         for box in r.boxes:
#             cls_id = int(box.cls[0])
#             label = model.names[cls_id]
#             conf = float(box.conf[0])

#             if label == "elephant" and conf > 0.5:
#                 elephant_detected = True

#                 x1, y1, x2, y2 = map(int, box.xyxy[0])

#                 # Draw box
#                 cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)

#                 # Draw label
#                 cv2.putText(
#                     frame,
#                     f"{label} {conf:.2f}",
#                     (x1, y1 - 10),
#                     cv2.FONT_HERSHEY_SIMPLEX,
#                     0.7,
#                     (0, 255, 0),
#                     2
#                 )

#     # 🚨 SEND ALERT (REAL-TIME)
#     if elephant_detected:
#         try:
#             requests.get("http://localhost:5000/alert")
#         except:
#             pass

#     # 🎥 START RECORDING
#     if elephant_detected and not recording:
#         recording = True
#         start_time = time.time()
#         frames = []
#         print("🎥 Recording started")

#     # 🎥 RECORD FRAMES
#     if recording:
#         frames.append(frame)

#         if time.time() - start_time >= 4:
#             recording = False

#             filename = f"clip_{int(time.time())}.mp4"
#             height, width, _ = frames[0].shape

#             out = cv2.VideoWriter(
#                 filename,
#                 cv2.VideoWriter_fourcc(*'mp4v'),
#                 fps,
#                 (width, height)
#             )

#             for f in frames:
#                 out.write(f)

#             out.release()

#             print("📤 Sending to backend...")

#             try:
#                 files = {'video': open(filename, 'rb')}
#                 response = requests.post("http://localhost:5000/upload", files=files)
#                 print("✅ Uploaded:", response.json())
#             except Exception as e:
#                 print("❌ Upload error:", e)

#     # Show live feed
#     cv2.imshow("Elephant Detection", frame)

#     if cv2.waitKey(1) & 0xFF == ord("q"):
#         break

# cap.release()
# cv2.destroyAllWindows()





# import cv2
# import time
# import requests
# from ultralytics import YOLO

# # ✅ Load YOLO model
# model = YOLO("yolov8s.pt")

# # ✅ FIX: Use DirectShow backend (IMPORTANT)
# cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)

# # ✅ Check camera
# if not cap.isOpened():
#     print("❌ Camera not opening")
#     exit()

# # FPS setup
# fps = int(cap.get(cv2.CAP_PROP_FPS))
# if fps == 0:
#     fps = 20

# recording = False
# start_time = None
# frames = []

# # 🔥 Alert control (avoid spamming)
# last_alert_time = 0
# ALERT_COOLDOWN = 5  # seconds

# while True:
#     ret, frame = cap.read()
#     if not ret:
#         print("❌ Frame not received")
#         break

#     results = model(frame, verbose=False)

#     elephant_detected = False

#     # 🔥 DETECTION + BOUNDING BOX
#     for r in results:
#         for box in r.boxes:
#             cls_id = int(box.cls[0])
#             label = model.names[cls_id]
#             conf = float(box.conf[0])

#             if label == "elephant" and conf > 0.5:
#                 elephant_detected = True

#                 x1, y1, x2, y2 = map(int, box.xyxy[0])

#                 # Draw box
#                 cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)

#                 # Label
#                 cv2.putText(
#                     frame,
#                     f"{label} {conf:.2f}",
#                     (x1, y1 - 10),
#                     cv2.FONT_HERSHEY_SIMPLEX,
#                     0.7,
#                     (0, 255, 0),
#                     2
#                 )

#     # 🚨 ALERT (with cooldown)
#     current_time = time.time()
#     if elephant_detected and (current_time - last_alert_time > ALERT_COOLDOWN):
#         try:
#             requests.get("http://localhost:5000/alert")
#             print("🚨 Alert sent")
#             last_alert_time = current_time
#         except Exception as e:
#             print("❌ Alert error:", e)

#     # 🎥 START RECORDING
#     if elephant_detected and not recording:
#         recording = True
#         start_time = time.time()
#         frames = []
#         print("🎥 Recording started")

#     # 🎥 RECORD FRAMES
#     if recording:
#         frames.append(frame.copy())

#         # Stop after 4 seconds
#         if time.time() - start_time >= 4:
#             recording = False

#             filename = f"clip_{int(time.time())}.mp4"
#             height, width, _ = frames[0].shape

#             out = cv2.VideoWriter(
#                 filename,
#                 cv2.VideoWriter_fourcc(*'mp4v'),
#                 fps,
#                 (width, height)
#             )

#             for f in frames:
#                 out.write(f)

#             out.release()

#             print("📤 Sending to backend...")

#             try:
#                 with open(filename, "rb") as f:
#                     files = {"video": f}
#                     response = requests.post(
#                         "http://localhost:5000/upload",
#                         files=files
#                     )

#                 print("✅ Uploaded:", response.json())

#             except Exception as e:
#                 print("❌ Upload error:", e)

#     # ✅ Show live feed
#     cv2.imshow("Elephant Detection", frame)

#     # Exit
#     if cv2.waitKey(1) & 0xFF == ord("q"):
#         break

# # Cleanup
# cap.release()
# cv2.destroyAllWindows()


import cv2
import time
import requests
from ultralytics import YOLO

# ✅ Load model (you can also try yolov8n.pt for faster FPS)
model = YOLO("yolov8s.pt")

# ✅ Use DirectShow (best for Windows)
cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)

# 🔥 FORCE HIGH FPS + RESOLUTION
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
cap.set(cv2.CAP_PROP_FPS, 30)   # try 30 or 60

if not cap.isOpened():
    print("❌ Camera not opening")
    exit()

fps = cap.get(cv2.CAP_PROP_FPS)
print("🎯 Camera FPS:", fps)

recording = False
start_time = None
frames = []

# 🔥 Alert cooldown
last_alert_time = 0
ALERT_COOLDOWN = 5

# 🔥 FPS counter
prev_time = 0

while True:
    ret, frame = cap.read()
    if not ret:
        print("❌ Frame not received")
        break

    # 🔥 RESIZE FOR SPEED (VERY IMPORTANT)
    frame = cv2.resize(frame, (640, 480))

    # 🔥 YOLO INFERENCE (optimized)
    results = model(frame, imgsz=640, conf=0.5, verbose=False)

    elephant_detected = False

    for r in results:
        for box in r.boxes:
            cls_id = int(box.cls[0])
            label = model.names[cls_id]
            conf = float(box.conf[0])

            if label == "elephant":
                elephant_detected = True

                x1, y1, x2, y2 = map(int, box.xyxy[0])

                cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
                cv2.putText(
                    frame,
                    f"{label} {conf:.2f}",
                    (x1, y1 - 10),
                    cv2.FONT_HERSHEY_SIMPLEX,
                    0.7,
                    (0, 255, 0),
                    2,
                )

    # 🚨 ALERT
    current_time = time.time()
    if elephant_detected and (current_time - last_alert_time > ALERT_COOLDOWN):
        try:
            requests.get("http://localhost:5000/alert")
            print("🚨 Alert sent")
            last_alert_time = current_time
        except:
            pass

    # 🎥 RECORDING
    if elephant_detected and not recording:
        recording = True
        start_time = time.time()
        frames = []
        print("🎥 Recording started")

    if recording:
        frames.append(frame.copy())

        if time.time() - start_time >= 4:
            recording = False

            filename = f"clip_{int(time.time())}.mp4"
            height, width, _ = frames[0].shape

            out = cv2.VideoWriter(
                filename,
                cv2.VideoWriter_fourcc(*'mp4v'),
                25,   # stable FPS
                (width, height)
            )

            for f in frames:
                out.write(f)

            out.release()

            print("📤 Sending to backend...")

            try:
                with open(filename, "rb") as f:
                    files = {"video": f}
                    response = requests.post(
                        "http://localhost:5000/upload",
                        files=files
                    )
                print("✅ Uploaded")
            except Exception as e:
                print("❌ Upload error:", e)

    # 🔥 SHOW FPS ON SCREEN
    curr_time = time.time()
    fps_display = 1 / (curr_time - prev_time) if prev_time != 0 else 0
    prev_time = curr_time

    cv2.putText(
        frame,
        f"FPS: {int(fps_display)}",
        (10, 30),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.8,
        (0, 255, 255),
        2
    )

    cv2.imshow("Elephant Detection", frame)

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()