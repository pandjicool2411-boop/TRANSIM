#include "list.h"
#include <assert.h>
#include <stdio.h>
#include <string.h>

int sim_init(int kind);
int sim_append(const char *stop_id);
int sim_step(int direction);
int sim_restore(int position, int lap);
int sim_mark_visited(int position);
const char *sim_snapshot(void);
int sim_valid(void);
int sim_position(void);
int sim_lap(void);
void sim_free(void);

static void add(LinkedList *l, const char *id) { assert(ll_insert_tail(l,id)); assert(ll_validate(l)); }
static void test_single(void) {
  LinkedList l; assert(ll_init(&l,LL_SINGLE)); assert(ll_validate(&l));
  assert(ll_insert_at(&l,0,"s2")); assert(ll_insert_at(&l,0,"s1")); assert(ll_insert_at(&l,1,"s-mid")); add(&l,"s3"); assert(ll_size(&l)==4);
  assert(ll_find(&l,"s-mid")==1); assert(ll_find(&l,"not-found")==-1); assert(!ll_insert_tail(&l,"bad\"id"));
  assert(ll_move(&l,1)==1); assert(ll_position(&l)==3); assert(ll_completed(&l)); assert(ll_move(&l,1)==0);
  assert(ll_remove(&l,1)); assert(ll_size(&l)==3); assert(ll_validate(&l));
  assert(ll_remove(&l,0)); assert(ll_remove(&l,1)); assert(ll_remove(&l,0)); assert(ll_validate(&l)); ll_clear(&l);
}
static void test_double(void) {
  LinkedList l; assert(ll_init(&l,LL_DOUBLE)); add(&l,"d1"); add(&l,"d2"); add(&l,"d3");
  assert(strstr(ll_snapshot_json(&l),"\"prev\":\"NULL\"")!=NULL);
  assert(ll_move(&l,1)==1); assert(ll_move(&l,1)==1); assert(ll_move(&l,-1)==1); assert(ll_position(&l)==1);
  assert(ll_remove(&l,1)); assert(ll_validate(&l)); assert(ll_size(&l)==2); ll_clear(&l);
}
static void test_circular(void) {
  LinkedList l; assert(ll_init(&l,LL_CIRCULAR)); add(&l,"c1"); add(&l,"c2"); add(&l,"c3");
  assert(strstr(ll_snapshot_json(&l),"\"next\":\"ND-001\"")!=NULL);
  assert(ll_move(&l,1)==1); assert(ll_move(&l,1)==1); assert(ll_move(&l,1)==1); assert(ll_position(&l)==0); assert(ll_lap(&l)==1);
  assert(ll_remove(&l,0)); assert(ll_validate(&l)); assert(ll_size(&l)==2); ll_clear(&l);
}
static void test_wasm_api_facade(void) {
  assert(sim_init(LL_SINGLE)); assert(sim_append("stop-1")); assert(sim_append("stop-2"));
  assert(sim_valid()); assert(sim_position()==0); assert(strstr(sim_snapshot(),"\"head\":true")!=NULL);
  assert(sim_step(1)==1); assert(sim_position()==1); assert(sim_step(1)==0); sim_free();
  assert(sim_init(LL_DOUBLE)); assert(sim_append("stop-1")); assert(sim_append("stop-2"));
  assert(sim_restore(1,4)); assert(sim_mark_visited(0)); assert(strstr(sim_snapshot(),"\"lap\":4")!=NULL); assert(sim_valid()); sim_free();
}
int main(void) { test_single(); test_double(); test_circular(); test_wasm_api_facade(); puts("C linked list and WASM facade tests passed (single, double, circular, insert, delete, traversal, bounds, snapshot, cleanup)."); return 0; }
