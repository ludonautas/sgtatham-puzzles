# Provisional build for the touchscreen web pages in this directory.
# If they are adopted, this belongs in cmake/platforms/emscripten.cmake.
#
# Builds every puzzle that has a page here, and collects all the files
# needed to serve them in the 'site' subdirectory of the build directory.

cmake_minimum_required(VERSION 3.12)

project(puzzles-webapp
  LANGUAGES C)

set(site_dir ${CMAKE_BINARY_DIR}/site)

set(CMAKE_RUNTIME_OUTPUT_DIRECTORY ${site_dir})
add_subdirectory(.. puzzles EXCLUDE_FROM_ALL)

file(GLOB pages CONFIGURE_DEPENDS *.html)
file(GLOB shared_files CONFIGURE_DEPENDS *.css *.js)

add_custom_target(site ALL
  COMMAND ${CMAKE_COMMAND} -E copy_if_different
    ${pages} ${shared_files} ${site_dir})

foreach(page ${pages})
  get_filename_component(name ${page} NAME_WE)
  add_dependencies(site ${name})
endforeach()
