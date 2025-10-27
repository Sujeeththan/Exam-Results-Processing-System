input_fileName = input("Enter the file name from user:")

def ReadStudent_data(input_fileName):
    studentData = []
    try:
        with open(input_fileName, "r") as inFile:
            lines = inFile.readlines()
            for line in lines:
                data = line.strip().split(",")
                if len(data) != 4:
                    print("invalid record")
                    continue
                student_ID, student_Name, course, mark = data
                
                try:
                    mark = int(mark)
                    if mark < 0 or mark > 100:
                        print(f"Invalid mark for {student_Name}")
                        continue
                except ValueError:
                    print(f"Invalid mark format for {student_Name}")
                    continue
                studentData.append({
                    "id": student_ID,
                    "name": student_Name,
                    "course": course,
                    "mark": mark
                })
    except FileNotFoundError:
        print("Error: File not found")
    except Exception as e:
        print("Error while reading file:", e)
    return studentData
studentData = ReadStudent_data(input_fileName)

def Convert_marks_grades(mark):
    if 75 <= mark <= 100:
        return "A"
    elif 65 <= mark <= 74:
        return "B"
    elif 50 <= mark <= 64:
        return "C"
    else:
        return "F"
    
def generateResults_report(studentData):
    if not studentData:
        print("Student data unavailable for Results report.")
        return
    marks = [student["mark"] for student in studentData]
    passed = sum(1 for m in marks if m >= 50)
    failed = len(marks) - passed
    averageMark = sum(marks) / len(marks)
    highestMark = max(marks)
    lowestMark = min(marks)
    print("\nResults Report")
    print(f"Pass %: {(passed/len(marks))*100:.2f}")
    print(f"Fail %: {(failed/len(marks))*100:.2f}")
    print(f"Average Mark: {averageMark:.2f}")
    print(f"Highest Mark: {highestMark}")
    print(f"Lowest Mark: {lowestMark}")
    

    with open("results.txt", "w") as f:
        for s in studentData:
            f.write(f"{s['id']},{s['name']},{s['course']},{s['mark']},{Convert_marks_grades(s['mark'])}\n")
    print("Results saved to results.txt")
generateResults_report(studentData)


def search_student_recursive(studentData, student_ID, index=0):
    if index >= len(studentData):
        return None
    if studentData[index]["id"] == student_ID:
        return studentData[index]
    return search_student_recursive(studentData, student_ID, index + 1)


for s in studentData:
    s["grade"] = Convert_marks_grades(s["mark"])
    print(f"{s['id']} - {s['name']} - {s['course']} - {s['mark']} - Grade: {s['grade']}")
    
student_ID= input("\nEnter Student ID to search: ")
result = search_student_recursive(studentData, student_ID)
if result:
    print("Student Found:", result)
else:
    print("Student not found!")