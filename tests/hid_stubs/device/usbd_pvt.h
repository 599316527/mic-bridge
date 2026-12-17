#pragma once
#include <stdbool.h>
void usbd_defer_func(void (*)(void *), void *, bool);
