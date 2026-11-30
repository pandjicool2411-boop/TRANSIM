#include "list.h"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

#define ID_CAP 80
#define SNAP_CAP 32768
struct LLNode { char id[32]; char stop_id[ID_CAP]; int visited; struct LLNode *next, *prev; };
static char snapshot[SNAP_CAP];

static int valid_stop_id(const char *id) {
  if (!id || !id[0] || strlen(id) >= ID_CAP) return 0;
  for (const unsigned char *p = (const unsigned char *)id; *p; p++)
    if (!isalnum(*p) && *p != '-' && *p != '_') return 0;
  return 1;
}

static LLNode *node_at(const LinkedList *list, size_t position) {
  if (!list || position >= list->size) return NULL;
  LLNode *node = list->head;
  for (size_t i = 0; i < position && node; i++) node = node->next;
  return node;
}

int ll_init(LinkedList *list, LLKind kind) {
  if (!list || kind < LL_SINGLE || kind > LL_CIRCULAR) return 0;
  memset(list, 0, sizeof(*list)); list->kind = kind; return 1;
}

int ll_insert_tail(LinkedList *list, const char *stop_id) {
  if (!list) return 0;
  return ll_insert_at(list, list->size, stop_id);
}

int ll_insert_at(LinkedList *list, size_t position, const char *stop_id) {
  if (!list || position > list->size || !valid_stop_id(stop_id)) return 0;
  LLNode *node = (LLNode *)malloc(sizeof(*node));
  if (!node) return 0;
  memset(node, 0, sizeof(*node));
  snprintf(node->id, sizeof(node->id), "ND-%03zu", ++list->next_id);
  snprintf(node->stop_id, sizeof(node->stop_id), "%s", stop_id);
  if (!list->size) {
    list->head = list->tail = node;
    if (list->kind == LL_CIRCULAR) node->next = node;
  } else if (list->kind == LL_CIRCULAR) {
    LLNode *next = position == list->size ? list->head : node_at(list, position);
    LLNode *prev = position == 0 ? list->tail : node_at(list, position - 1);
    node->next = next; node->prev = list->kind == LL_DOUBLE ? prev : NULL; prev->next = node;
    if (list->kind == LL_DOUBLE) next->prev = node;
    if (position == 0) list->head = node;
    if (position == list->size) list->tail = node;
  } else {
    LLNode *next = position == list->size ? NULL : node_at(list, position);
    LLNode *prev = position == 0 ? NULL : node_at(list, position - 1);
    node->next = next; node->prev = list->kind == LL_DOUBLE ? prev : NULL;
    if (prev) prev->next = node; else list->head = node;
    if (next && list->kind == LL_DOUBLE) next->prev = node;
    if (position == list->size) list->tail = node;
  }
  list->size++;
  if (list->size == 1) { list->current = node; list->position = 0; node->visited = 1; }
  else if (position <= list->position) list->position++;
  return 1;
}

int ll_find(const LinkedList *list, const char *stop_id) {
  if (!list || !valid_stop_id(stop_id)) return -1;
  const LLNode *node = list->head;
  for (size_t i = 0; i < list->size && node; i++, node = node->next)
    if (strcmp(node->stop_id, stop_id) == 0) return (int)i;
  return -1;
}

int ll_remove(LinkedList *list, size_t position) {
  if (!list || position >= list->size) return 0;
  size_t old_position = list->position;
  LLNode *node = node_at(list, position);
  if (!node) return 0;
  int was_tail = node == list->tail;
  if (list->size == 1) list->head = list->tail = list->current = NULL;
  else if (list->kind == LL_CIRCULAR) {
    LLNode *prev = node->prev;
    if (!prev) { prev = list->head; while (prev->next != node) prev = prev->next; }
    LLNode *next = node->next;
    if (node == list->head) list->head = next;
    if (node == list->tail) list->tail = prev;
    prev->next = next;
    if (list->kind == LL_DOUBLE) { next->prev = prev; list->head->prev = list->tail; }
    if (list->current == node) {
      list->current = next;
      if (node == list->tail) list->position = 0;
    }
  } else {
    LLNode *prev = node->prev;
    if (list->kind == LL_SINGLE && position > 0) prev = node_at(list, position - 1);
    LLNode *next = node->next;
    if (prev) prev->next = next; else list->head = next;
    if (next) { if (list->kind == LL_DOUBLE) next->prev = prev; }
    else list->tail = prev;
    if (list->current == node) list->current = next ? next : prev;
  }
  free(node); list->size--;
  if (list->size && position < old_position) list->position = old_position - 1;
  else if (list->size && position == old_position && list->kind != LL_CIRCULAR && was_tail) list->position = list->size - 1;
  else if (list->size && position == old_position && position >= list->size) list->position = list->size - 1;
  else if (!list->size) list->position = 0;
  return ll_validate(list);
}

int ll_move(LinkedList *list, int direction) {
  if (!list || !list->head || !list->current || (direction != 1 && direction != -1)) return -2;
  if (direction < 0 && list->kind != LL_DOUBLE) return -2;
  if (direction > 0 && list->current == list->tail && list->kind != LL_CIRCULAR) {
    if (list->kind == LL_SINGLE) list->completed = 1;
    return 0;
  }
  if (direction < 0 && list->current == list->head) return 0;
  if (direction > 0) {
    list->current->visited = 1;
    list->current = list->current->next;
    list->current->visited = 1;
    if (list->kind == LL_CIRCULAR && list->current == list->head) { list->lap++; list->position = 0; }
    else list->position++;
  } else { list->current = list->current->prev; list->position--; }
  if (list->kind == LL_SINGLE && list->current == list->tail) list->completed = 1;
  return 1;
}

int ll_restore(LinkedList *list, size_t position, size_t lap) {
  if (!list || position >= list->size) return 0;
  list->position = position; list->lap = lap; list->current = node_at(list, position); list->completed = 0;
  return list->current != NULL;
}

int ll_mark_visited(LinkedList *list, size_t position) {
  LLNode *node = node_at(list, position);
  if (!node) return 0;
  node->visited = 1; return 1;
}

int ll_validate(const LinkedList *list) {
  if (!list || list->kind < LL_SINGLE || list->kind > LL_CIRCULAR) return 0;
  if (!list->size) return !list->head && !list->tail && !list->current;
  if (!list->head || !list->tail || !list->current || list->position >= list->size) return 0;
  if (node_at(list, list->position) != list->current) return 0;
  LLNode *node = list->head, *previous = NULL; size_t count = 0;
  while (node && count < list->size) {
    if (list->kind == LL_DOUBLE && node->prev != previous) return 0;
    if (list->kind == LL_SINGLE && node->prev) return 0;
    if (count + 1 == list->size) break;
    previous = node; node = node->next; count++;
  }
  if (count + 1 != list->size || node != list->tail) return 0;
  if (list->kind == LL_CIRCULAR) {
    if (list->tail->next != list->head) return 0;
    if (list->kind == LL_DOUBLE && list->head->prev != list->tail) return 0;
  } else if (list->tail->next != NULL || list->head->prev != NULL) return 0;
  return 1;
}

void ll_clear(LinkedList *list) {
  if (!list) return;
  LLNode *node = list->head;
  for (size_t i = 0; i < list->size && node; i++) { LLNode *next = node->next; free(node); node = next; }
  memset(list, 0, sizeof(*list));
}
size_t ll_size(const LinkedList *list) { return list ? list->size : 0; }
size_t ll_position(const LinkedList *list) { return list ? list->position : 0; }
size_t ll_lap(const LinkedList *list) { return list ? list->lap : 0; }
int ll_completed(const LinkedList *list) { return list ? list->completed : 0; }

static void append(char *out, size_t cap, size_t *used, const char *text) {
  if (*used >= cap) return;
  int written = snprintf(out + *used, cap - *used, "%s", text);
  if (written > 0) *used += (size_t)written < cap - *used ? (size_t)written : cap - *used;
}

const char *ll_snapshot_json(const LinkedList *list) {
  size_t used = 0;
  if (!list || !ll_validate(list)) return "{\"valid\":false,\"error\":\"Struktur pointer tidak valid\",\"nodes\":[]}";
  snprintf(snapshot, sizeof(snapshot), "{\"valid\":true,\"size\":%zu,\"position\":%zu,\"lap\":%zu,\"completed\":%s,\"nodes\":[", list->size, list->position, list->lap, list->completed ? "true" : "false");
  used = strlen(snapshot);
  const LLNode *node = list->head;
  for (size_t i = 0; i < list->size; i++) {
    char item[512], next[32] = "NULL", prev[32] = "NULL";
    if (node->next) snprintf(next, sizeof(next), "%s", node->next->id);
    if (node->prev) snprintf(prev, sizeof(prev), "%s", node->prev->id);
    snprintf(item, sizeof(item), "%s{\"id\":\"%s\",\"stopId\":\"%s\",\"order\":%zu,\"next\":\"%s\",\"prev\":\"%s\",\"status\":\"%s\",\"head\":%s,\"tail\":%s,\"nextNull\":%s}", i ? "," : "", node->id, node->stop_id, i + 1, next, prev, i == list->position ? "Active" : node->visited ? "Passed" : "Waiting", i == 0 ? "true" : "false", i + 1 == list->size ? "true" : "false", node->next ? "false" : "true");
    append(snapshot, sizeof(snapshot), &used, item); node = node->next;
  }
  append(snapshot, sizeof(snapshot), &used, "]}"); return snapshot;
}
