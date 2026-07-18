# JSON
import json
# with open("loyha.json") as f:
#     data=json.load(f)
#     b=data['branches']
#     for i in b:
#         print(i['name'])


# with open("loyha.json") as f:
#     data=json.load(f)
#     a=data['branches']
#     for i in  a:
#         t=i['teachers']
#         for x in t:
#             if 'Python' in x['subject']:
#                 print(f"{x}")



# with open("loyha.json") as f:
#     data=json.load(f)
#     count=0
#     a=data['branches']
#     for i in a:
#         print(i['name'])
#         s=i['students']
#         for x in s:
#             if 'id' in x:
#                 print(1)


# with open("loyha.json") as f:
#     data=json.load(f)
#     a=data['branches']
#     for i in a:
#         print(i['name'])
#         s=i['students']
#         for x in s:
#             print(x['payment'])
#             max_student = max(i["students"], key=lambda x: x["payment"])
#     print(max_student)



# with open("loyha.json") as f:
#     data=json.load(f)
#     a=data['branches']
#     sum=0
#     for i in a:
#         # print(i['name'])
#         s=i['students']
#         for x in s:
#                 sum+=x['payment']
#     print(sum) 
# 



# with open("loyha.json") as f:
#     data=json.load(f)
#     a=data['branches']
#     for i in  a:
#         t=i['teachers']
#         for x in t:
#             if x['experience'] >= 5:
#                 print(x['name'])




# with open("loyha.json") as f:
#     data=json.load(f)
#     a=data['branches']
#     for i in  range(len(a)):
#         t=a[i]['teachers']
#         flag = False
#         for x in t:
#             if x['subject'] != "Python":
#                 flag = True
#         if flag:
#             a[i] = a[i+1]
#     else:
#         print(a[i]['name'])



# a=[2,7,11,15]
# b=9

# for i in range(len(a)):
#     for x in range(i + 1, len(a)):
#         if a[i] + a[x] == b:
#             print(i, x)
        
# x=121
# if x < 0:
#     print(False)

# if str(x) == str(x)[::-1]:
#     print(True)
# else:
#     print(False)


a='IMI'
a=list(a)
roman = {
    "I": 1,
    "V": 5,
    "X": 10,
    "L": 50,
    "C": 100,
    "D": 500,
    "M": 1000
}
for k,v in roman.items():
    if k==a[0]:
        print(v)



            
    
    
    
                


    

            

            
            

        

            
                