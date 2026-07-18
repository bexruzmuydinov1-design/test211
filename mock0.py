from functools import reduce

# masala 1

# sana=input("<<<")
# kun=sana.split()[0]
# oy=sana.split()[1].lower()
# yil=sana.split()[2]
# if oy=='yanvar':
#     print(f"""("{kun}.{oy}.{yil}")""")
# if oy=='fevral':
#     print(f"""("{kun}.{oy}.{yil}")""")
# if oy=='mart':
#     print(f"""("{kun}.{oy}.{yil}")""")
# if oy=='aprel':
#     print(f"""("{kun}.{oy}.{yil}")""")
# if oy=='may':
#     print(f"""("{kun}.{oy}.{yil}")""")
# if oy=='iyun':
#     print(f"""("{kun}.{oy}.{yil}")""")
# if oy=='iyul':
#     print(f"""("{kun}.{oy}.{yil}")""")
# if oy=='avgust':
#     print(f"""("{kun}.{oy}.{yil}")""")
# if oy=='sentyabr':
#     print(f"""("{kun}.{oy}.{yil}")""")
# if oy=='oktyabr':
#     print(f"""("{kun}.{oy}.{yil}")""")
# if oy=='decabr':
#     print(f"""("{kun}.{oy}.{yil}")""")
# msala 2===================================
# a=[3, 7, 12, 7, 5, 3, 9, 12, 15, 7]
# a = set(a)
# natija = sum(a) / len(a)
# print(natija)
# ===============================================3
# products = { "olma": 12000, "banan": 18000, "shaftoli": 15000, "uzum":20000}
# m=input("meva; ").lower()
# for k,v in products.items():
#     if m!=k:
#         print("Yo`q")
#         break
#     else:
#         print("Bor")
#         a=int(input("Nechi kg; "))
#         print(f"{k}  Narxi; {v*a}")
# # masala 4
# matn=input(">>>; ").split()
# print(max(matn,key=lambda x:len(x)))   #shart1
# print(sorted(matn,key=lambda x:x[0]))  #shart2
# print(reduce(lambda acc , x : acc + 1, matn, 0))
# c=0
# for i in matn:
#     if type(i)==str:
#         c+=1
# print(c)


# ===============================================masala1
# a=[[10, 20], [40], [30, 56, 25], [10, 20], [33], [40]]
# b=[]
# for i in a:
#     if i not  in b:
#         b.append(i)
# print(b)
# =========================masala2
# a = [ 
#     [1, 2], 
#     [3, 4] 
# ] 
 
# b = [ 
#     [5, 6], 
#     [7, 8] 
# ] 
# new=[]
# new.append(a[0][0]+b[0][0])
# new.append(a[0][1]+b[0][1])
# new.append(a[1][0]+b[1][0])
# new.append(a[1][1]+b[1][1])
# print(new)
# ===============================masala3
# def count_passing_students(grades: list[int], passingGrade: int) -> int:
#     cou=0 
#     for i in grades:
#         if i>=passingGrade:
#             cou+=1
#     return cou,'Otish bali',passingGrade


# lst=[80, 90, 66, 61, 60]
# bal=int(input("O`tish bali; "))
# print(count_passing_students(lst,bal))
# =========================================masala4
# def ends_with_gram(a:str):
#     new=[]
#     for i in a:
#         if i[-4:].lower()=='gram':
#             new.append(i)
#     return new
# a = [
#     "Telegram",
#     "proGram",
#     "Instagram",
#     "WhatsApp",
#     "YouTube",
#     "Facebook",
#     "TikTok",
#     "Python",
#     "JavaScript",
#     "Visual Studio Code",
#     "Discord",
#     "Spotify",
#     "Google Chrome",
#     "Microsoft Word",
#     "ChatGPT"
# ]
# print(ends_with_gram(a))







    
    

































































# masala 2
