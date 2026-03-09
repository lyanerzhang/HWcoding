from collections import deque

queue = deque() # 创建空队列
queue.append("a")
queue.append("b")
queue.append("c")

print("队列", queue)

firstele = queue.popleft()
print("移除的元素", firstele)
print("移除后的队列", queue)

print("查看第一个元素", queue[0])

is_empty = len(queue) == 0
print("检查是否为空", is_empty)

size = len(queue)
print("获取队列大小", size)

vec = [2,4,6]
list = [3*x for x in vec]
print(list)

t = 12,34,"xx"
c = tuple(t)
a = (2,3,4)
print(type(t), t)
print(type(c))
print(type(a))