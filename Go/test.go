package main

import "fmt"

var b string = "abc" // 全局变量，允许声明但不使用

func main() {
	// var a string = "abc" // 局部变量，必须使用
	_, _, d := 1, 2, 3 // 短变量声明，必须使用
	fmt.Println("Hello, World!", d)
	nums := []int{1, 2, 3, 4, 5}
	for index, num := range nums {
		fmt.Println(index, num)
	}
	s := make([]int, 3, 3)
	s2 := s
	s = append(s, 4)
	s[0] = 999
	fmt.Print(s)
	fmt.Print(s2)
}
