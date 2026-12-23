cmake_minimum_required(VERSION 3.22.1)
project("androidcontrolpannel")

add_library(
        androidcontrolpannel
        SHARED
        native-lib.cpp)

find_library(log-lib log)

target_link_libraries(
        androidcontrolpannel
        ${log-lib})
        
