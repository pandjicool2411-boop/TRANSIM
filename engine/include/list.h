#ifndef TRANSIM_LIST_H
#define TRANSIM_LIST_H

#include <stddef.h>

typedef enum { LL_SINGLE = 1, LL_DOUBLE = 2, LL_CIRCULAR = 3 } LLKind;
typedef struct LLNode LLNode;
typedef struct { LLKind kind; LLNode *head, *tail, *current; size_t size, position, lap, next_id; int completed; } LinkedList;

int ll_init(LinkedList *list, LLKind kind);
int ll_insert_tail(LinkedList *list, const char *stop_id);
int ll_insert_at(LinkedList *list, size_t position, const char *stop_id);
int ll_remove(LinkedList *list, size_t position);
int ll_find(const LinkedList *list, const char *stop_id);
int ll_move(LinkedList *list, int direction);
int ll_restore(LinkedList *list, size_t position, size_t lap);
int ll_mark_visited(LinkedList *list, size_t position);
int ll_validate(const LinkedList *list);
void ll_clear(LinkedList *list);
size_t ll_size(const LinkedList *list);
size_t ll_position(const LinkedList *list);
size_t ll_lap(const LinkedList *list);
int ll_completed(const LinkedList *list);
const char *ll_snapshot_json(const LinkedList *list);

#endif
